package com.syrian020.tts;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.PermissionState;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.nio.ByteBuffer;
import java.nio.ByteOrder;
import java.security.MessageDigest;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;
import java.util.TimeZone;
import java.util.UUID;
import java.util.concurrent.Callable;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
import java.util.concurrent.TimeUnit;
import java.util.ArrayList;
import java.util.List;

import org.json.JSONArray;
import org.json.JSONObject;

import okhttp3.MediaType;
import okhttp3.OkHttpClient;
import okhttp3.Request;
import okhttp3.RequestBody;
import okhttp3.Response;
import okhttp3.WebSocket;
import okhttp3.WebSocketListener;
import okio.ByteString;

/**
 * EdgeTTS plugin: synthesizes speech with Microsoft's free neural voices
 * (the same endpoint edge-tts uses) and writes the MP3 to the app cache.
 * Requires internet. JS side plays the returned file path.
 */
@CapacitorPlugin(name = "EdgeTTS", permissions = {
        @Permission(alias = "microphone", strings = {android.Manifest.permission.RECORD_AUDIO})
})
public class EdgeTtsPlugin extends Plugin {

    private static final String TOKEN = "6A5AA1D4EAFF4E9FB37E23D68491D6F4";
    private static final String GEC_VERSION = "2-143.0.3650.75";
    private static final String UA =
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
                    + " (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0";
    private static final long WIN_EPOCH = 11644473600L;
    // "Copyright (C) Microsoft Corporation. All rights reserved." as LE u32 words,
    // the constant prefix Edge feeds into the v2 Sec-MS-GEC hash.
    private static final int[] GEC_PREFIX_WORDS = {
            0x79706f43, 0x68676972, 0x43282074, 0x694d2029, 0x736f7263, 0x2074666f,
            0x70726f43, 0x7461726f, 0x2e6e6f69, 0x6c6c4120, 0x67697220, 0x20737468,
            0x65736572, 0x64657672, 0x0000002e };
    private static final int GEC_PREFIX_LENGTH = 57;

    private final OkHttpClient client = new OkHttpClient();

    // Shared WebSocket: the Edge endpoint accepts several SSML turns on one
    // connection, so keeping it open skips the TCP+TLS+WS handshake that made
    // every phrase wait ~1-2s. Serialized by wsLock; self-heals on close.
    // Listener callbacks never take wsLock — the synth thread holds it while
    // waiting on latches, so these must be plain volatile reads or it deadlocks.
    private final Object wsLock = new Object();
    private volatile WebSocket ws;
    private volatile boolean wsOpen;
    private volatile CountDownLatch openLatch;
    private volatile ReqCtx active;

    private static class ReqCtx {
        final CountDownLatch latch = new CountDownLatch(1);
        Exception err;
        boolean gotAudio;
        boolean turnEnd;
        FileOutputStream fos;
        String reqId;
    }

    private android.media.MediaPlayer mediaPlayer;
    private PluginCall pendingPlayCall;

    /**
     * Plays a synthesized MP3 natively with MediaPlayer. We do NOT request
     * audio focus, so the WebView <video> keeps playing alongside TTS
     * (a second HTMLAudioElement would suspend it inside the WebView).
     */
    @PluginMethod
    public void play(PluginCall call) {
        String path = call.getString("path");
        if (path == null || path.isEmpty()) {
            call.reject("missing path");
            return;
        }
        stopPlayer(true);
        try {
            android.media.MediaPlayer mp = new android.media.MediaPlayer();
            mediaPlayer = mp;
            pendingPlayCall = call;
            mp.setDataSource(path);
            mp.setOnCompletionListener(m -> {
                PluginCall pc = pendingPlayCall;
                pendingPlayCall = null;
                cleanupPlayer();
                if (pc != null) pc.resolve();
            });
            mp.setOnErrorListener((m, what, extra) -> {
                PluginCall pc = pendingPlayCall;
                pendingPlayCall = null;
                cleanupPlayer();
                if (pc != null) pc.reject("playback error " + what);
                return true;
            });
            mp.prepare();
            mp.start();
        } catch (Exception e) {
            pendingPlayCall = null;
            cleanupPlayer();
            call.reject("play failed: " + e.getMessage(), e);
        }
    }

    @PluginMethod
    public void stop(PluginCall call) {
        stopPlayer(true);
        call.resolve();
    }

    /** Small native HTTP bridge for YouTube caption endpoints. WebView fetch is
     * blocked by CORS there, while these endpoints are only read-only metadata. */
    private static boolean isAllowedApiUrl(String url) {
        try {
            String host = new java.net.URL(url).getHost();
            return "youtube.com".equals(host) || "www.youtube.com".equals(host)
                    || "text.pollinations.ai".equals(host)
                    || "api.openverse.org".equals(host)
                    || "api.mymemory.translated.net".equals(host);
        } catch (Exception e) {
            return false;
        }
    }

    @PluginMethod
    public void postJson(PluginCall call) {
        final String url = call.getString("url");
        final String body = call.getString("body", "{}");
        if (url == null || !url.startsWith("https://") || !isAllowedApiUrl(url)) {
            call.reject("missing or insecure url");
            return;
        }
        new Thread(() -> {
            try {
                Request req = new Request.Builder().url(url)
                        .post(RequestBody.create(body, MediaType.get("application/json; charset=utf-8")))
                        .header("Content-Type", "application/json")
                        .header("User-Agent", "com.google.android.youtube/20.10.38 (Linux; U; Android 11) gzip")
                        .build();
                try (Response resp = client.newCall(req).execute()) {
                    JSObject out = new JSObject();
                    out.put("status", resp.code());
                    out.put("body", resp.body() != null ? resp.body().string() : "");
                    call.resolve(out);
                }
            } catch (Exception e) {
                call.reject("post failed: " + e.getMessage(), e);
            }
        }).start();
    }

    @PluginMethod
    public void getText(PluginCall call) {
        final String url = call.getString("url");
        if (url == null || !url.startsWith("https://") || !isAllowedApiUrl(url)) {
            call.reject("missing or insecure url");
            return;
        }
        new Thread(() -> {
            try {
                Request req = new Request.Builder().url(url)
                        .header("User-Agent", "com.google.android.youtube/20.10.38 (Linux; U; Android 11) gzip")
                        .build();
                try (Response resp = client.newCall(req).execute()) {
                    JSObject out = new JSObject();
                    out.put("status", resp.code());
                    out.put("body", resp.body() != null ? resp.body().string() : "");
                    call.resolve(out);
                }
            } catch (Exception e) {
                call.reject("get failed: " + e.getMessage(), e);
            }
        }).start();
    }

    private void cleanupPlayer() {
        if (mediaPlayer != null) {
            try { mediaPlayer.stop(); } catch (Exception ignored) {}
            try { mediaPlayer.release(); } catch (Exception ignored) {}
            mediaPlayer = null;
        }
    }

    private void stopPlayer(boolean resolvePending) {
        PluginCall pc = pendingPlayCall;
        pendingPlayCall = null;
        cleanupPlayer();
        if (resolvePending && pc != null) pc.resolve();
    }

    @PluginMethod
    public void speak(PluginCall call) {
        String text = call.getString("text");
        String voice = call.getString("voice", "fr-FR-YvetteNeural");
        String rate = call.getString("rate", "+0%");
        String lang = call.getString("lang", "fr-FR");
        if (text == null || text.trim().isEmpty()) {
            call.reject("missing text");
            return;
        }
        final String t = text;
        final String v = voice;
        final String r = rate;
        final String l = lang;
        new Thread(() -> {
            try {
                File out = synth(t, v, r, l);
                JSObject res = new JSObject();
                res.put("path", out.getAbsolutePath());
                call.resolve(res);
            } catch (Exception e) {
                call.reject("edge-tts failed: " + e.getMessage(), e);
            }
        }).start();
    }

    /**
     * Synthesizes a whole conversation into one MP3 by concatenating the MP3
     * frames returned for each segment. The Edge service emits raw MP3 frames,
     * so concatenation is accepted by Android/media players.
     */
    @PluginMethod
    public void exportConversation(PluginCall call) {
        final String itemsJson = call.getString("itemsJson");
        final String requestedName = call.getString("name", "conversation");
        if (itemsJson == null || itemsJson.trim().isEmpty()) {
            call.reject("missing itemsJson");
            return;
        }
        new Thread(() -> {
            FileOutputStream outStream = null;
            try {
                JSONArray arr = new JSONArray(itemsJson);
                if (arr.length() == 0) throw new Exception("empty conversation");
                String safe = requestedName.replaceAll("[\\\\/:*?\"<>|\\p{Cntrl}]", "-").trim();
                if (safe.isEmpty()) safe = "conversation";
                if (safe.length() > 60) safe = safe.substring(0, 60);
                File out = new File(getContext().getCacheDir(), safe + "-" + System.currentTimeMillis() + ".mp3");
                outStream = new FileOutputStream(out);
                byte[] buf = new byte[16384];
                List<int[]> chunks = new ArrayList<>();
                for (int start = 0; start < arr.length();) {
                    int end = start, chars = 0;
                    while (end < arr.length() && end - start < 4 && chars < 700) {
                        String t = arr.getJSONObject(end).optString("text", "").trim();
                        if (!t.isEmpty()) chars += t.length() + 1;
                        end++;
                    }
                    chunks.add(new int[]{start, end});
                    start = end;
                }
                ExecutorService pool = Executors.newFixedThreadPool(Math.min(6, chunks.size()));
                List<Future<File>> jobs = new ArrayList<>();
                for (final int[] chunk : chunks) {
                    jobs.add(pool.submit(new Callable<File>() {
                        @Override public File call() throws Exception {
                            return synthBatchDirect(arr, chunk[0], chunk[1]);
                        }
                    }));
                }
                pool.shutdown();
                for (int ci = 0; ci < chunks.size(); ci++) {
                    int[] chunk = chunks.get(ci);
                    File part = null;
                    try { part = jobs.get(ci).get(); } catch (Exception ignored) {}
                    if (part != null) {
                        appendFile(part, outStream, buf);
                        continue;
                    }
                    // If a parallel/multi-voice chunk fails, keep correctness with
                    // the slower per-sentence path for just that chunk.
                    for (int i = chunk[0]; i < chunk[1]; i++) {
                        JSONObject it = arr.getJSONObject(i);
                        String text = it.optString("text", "").trim();
                        if (text.isEmpty()) continue;
                        String voice = it.optString("voice", "fr-FR-DeniseNeural");
                        String rate = it.optString("rate", "+0%");
                        String lang = it.optString("locale", it.optString("lang", "fr-FR"));
                        File one = synth(text, voice, rate, lang);
                        appendFile(one, outStream, buf);
                    }
                }
                outStream.close();
                JSObject res = new JSObject();
                res.put("path", out.getAbsolutePath());
                res.put("uri", "file://" + out.getAbsolutePath());
                call.resolve(res);
            } catch (Exception e) {
                call.reject("conversation export failed: " + e.getMessage(), e);
            } finally {
                try { if (outStream != null) outStream.close(); } catch (Exception ignored) {}
            }
        }).start();
    }

    // Opens the shared socket ahead of the first speak() so the first tap is fast.
    @PluginMethod
    public void prewarm(PluginCall call) {
        new Thread(() -> {
            synchronized (wsLock) {
                try { ensureWs(); } catch (Exception ignored) {}
            }
            call.resolve();
        }).start();
    }

    private static int rol16(int x) { return (x << 16) | (x >>> 16); }

    // v2 Sec-MS-GEC coefficient table (from the Edge browser's own DRM flow).
    private static final int[][] CS64_COEFF = {
            { 0xe82e91b1, 0xb32700d0 }, { 0x44de24c6, 0x88dff51d },
            { 0x3beb65bc, 0x29514038 }, { 0xc89c5933, 0xb328cbdf },
            { 0x8d1ec211, 0xd405b4d5 }, { 0x314ef5d5, 0x26e55f3c },
            { 0xe92491b1, 0x607801c6 }, { 0xf0a5b9d5, 0x82b2c1fb },
            { 0x06064cf3, 0xfa51a3da }, { 0xda79fa60, 0x207cc464 },
            { 0xbed20560, 0x3c3c74f3 }, { 0x89f9c9f8, 0xd2d14b61 },
            { 0x35fa38c6, 0xbb04a2c1 }, { 0xcb49e3c6, 0xc5626167 } };

    private static int leWord(byte[] b, int off) {
        return (b[off] & 0xff) | ((b[off + 1] & 0xff) << 8)
                | ((b[off + 2] & 0xff) << 16) | ((b[off + 3] & 0xff) << 24);
    }

    // CS64 digest over "\x00" + data: 14 fixed terms, then one per input word.
    private static int[] cs64(byte[] data, byte[] digest) {
        int keyA = leWord(digest, 0) | 1, keyB = leWord(digest, 4) | 1;
        int factorA = keyA * 0x82893933, factorB = keyB * 0x82893933;

        // little-endian u32 words of "\x00" + data, padded to an even count
        int nWords = (data.length + 1 + 3) / 4;
        if (nWords % 2 == 1) nWords++;
        byte[] salted = new byte[nWords * 4];
        System.arraycopy(data, 0, salted, 1, data.length);
        int[] words = new int[nWords];
        for (int i = 0; i < nWords; i++) words[i] = leWord(salted, i * 4);

        int n = CS64_COEFF.length + nWords;
        int[] terms = new int[n], offsets = new int[n];
        for (int i = 0; i < CS64_COEFF.length; i++) {
            terms[i] = CS64_COEFF[i][0] * (i % 2 == 0 ? factorA : factorB);
            offsets[i] = CS64_COEFF[i][1];
        }
        for (int i = 0; i < nWords; i++) {
            int term = words[i] * (i % 2 == 0 ? keyA : keyB);
            int offset = rol16(words[i]) * (i % 2 == 0 ? 0xef0569fb : 0xc31713db);
            if (i == 0) {
                term += 0xf2f90b1a * factorA;
                offset += 0x0b1a0000;
            }
            terms[CS64_COEFF.length + i] = term;
            offsets[CS64_COEFF.length + i] = offset;
        }

        int swapAcc = 0, swapLast = 0, state = 0, acc = 0;
        for (int i = 0; i < n; i += 2) {
            int x = terms[i], y = terms[i + 1];
            int t = rol16(offsets[i] + x);
            int q = t * 0x76f50f34;
            swapAcc += rol16(q) * 0xc3efea97 + q;
            t = rol16(offsets[i + 1] + y);
            q = t * 0x1881ce3c;
            swapLast = rol16(q) * 0x35bd1ec9 + q;
            swapAcc += swapLast;
            state = state * keyA + x;
            state = rol16(state) * 0xcf98b111;
            state = rol16(state) * 0x87085b9f;
            state = rol16(state) * 0x12ceb96d;
            state = rol16(state) * 0x257e1d83;
            acc += state;
            t = state * keyB + y;
            t = rol16(t) * 0xa27416f5;
            t = rol16(t) * 0xd38396ff;
            state = rol16(rol16(t) * 0x7c932b89) * 0xbfa49f69;
            acc += state;
        }
        return new int[] { swapLast ^ state, swapAcc ^ acc };
    }

    // v2 Sec-MS-GEC: "<CS64 hex>-<SHA256 hex>". SHA256 runs over the copyright
    // prefix + "<ticks><token>"; CS64 salts the same suffix with a leading NUL.
    private static String secMsGec() throws Exception {
        long ticks = System.currentTimeMillis() / 1000 + WIN_EPOCH;
        ticks -= ticks % 300;
        ticks *= 10_000_000L;
        byte[] suffix = (ticks + TOKEN).getBytes("US-ASCII");
        byte[] data = new byte[GEC_PREFIX_LENGTH + suffix.length];
        ByteBuffer bb = ByteBuffer.wrap(data).order(ByteOrder.LITTLE_ENDIAN);
        for (int w : GEC_PREFIX_WORDS) bb.putInt(w);
        System.arraycopy(suffix, 0, data, GEC_PREFIX_LENGTH, suffix.length);
        byte[] digest = MessageDigest.getInstance("SHA-256").digest(data);
        int[] cs = cs64(suffix, digest);
        StringBuilder sb = new StringBuilder(16 + 1 + digest.length * 2);
        for (int v : cs) {
            for (int i = 0; i < 4; i++) sb.append(String.format(Locale.US, "%02X", (v >>> (8 * i)) & 0xff));
        }
        sb.append('-');
        for (byte d : digest) sb.append(String.format(Locale.US, "%02X", d));
        return sb.toString();
    }

    // "fr-FR-YvetteNeural" -> "Microsoft Server Speech Text to Speech Voice (fr-FR, YvetteNeural)"
    // (the full form the real Edge browser sends)
    private static String fullVoiceName(String v) {
        if (v.startsWith("Microsoft Server Speech")) return v;
        int split = v.lastIndexOf('-');
        if (split > 0 && v.endsWith("Neural")) {
            return "Microsoft Server Speech Text to Speech Voice ("
                    + v.substring(0, split) + ", " + v.substring(split + 1) + ")";
        }
        return v;
    }

    private static String escXml(String s) {
        return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
                .replace("\"", "&quot;").replace("'", "&apos;");
    }

    private static String timestamp() {
        SimpleDateFormat f = new SimpleDateFormat(
                "EEE MMM dd yyyy HH:mm:ss 'GMT+0000 (Coordinated Universal Time)'", Locale.US);
        f.setTimeZone(TimeZone.getTimeZone("UTC"));
        return f.format(new Date());
    }

    private final WebSocketListener wsListener = new WebSocketListener() {
        @Override
        public void onOpen(WebSocket socket, Response response) {
            if (socket != ws) return;   // a discarded socket must not free the replacement's latch
            socket.send("X-Timestamp:" + timestamp()
                    + "\r\nContent-Type:application/json; charset=utf-8"
                    + "\r\nPath:speech.config\r\n\r\n"
                    + "{\"context\":{\"synthesis\":{\"audio\":{\"metadataoptions\":{"
                    + "\"sentenceBoundaryEnabled\":\"false\",\"wordBoundaryEnabled\":\"true\"},"
                    + "\"outputFormat\":\"audio-24khz-48kbitrate-mono-mp3\"}}}}\r\n");
            wsOpen = true;
            CountDownLatch ol = openLatch;
            if (ol != null) ol.countDown();
        }

        @Override
        public void onMessage(WebSocket socket, ByteString bytes) {
            if (socket != ws) return;
            ReqCtx ctx = active;
            if (ctx == null) return;
            try {
                byte[] b = bytes.toByteArray();
                if (b.length < 3) return;
                int hlen = ((b[0] & 0xff) << 8) | (b[1] & 0xff);
                // frames carry the request id in their headers — drop late audio
                // from a previous (timed-out) turn so it can't corrupt this file
                String head = new String(b, 2, hlen, "UTF-8");
                if (ctx.reqId != null && head.contains("X-RequestId:")
                        && !head.contains(ctx.reqId)) return;
                if (b.length > 2 + hlen) {
                    ctx.fos.write(b, 2 + hlen, b.length - 2 - hlen);
                    ctx.gotAudio = true;
                }
            } catch (Exception e) {
                ctx.err = e;
                ctx.latch.countDown();
            }
        }

        @Override
        public void onMessage(WebSocket socket, String text2) {
            if (socket != ws) return;
            ReqCtx ctx = active;
            if (ctx == null) return;
            if (text2.contains("Path:turn.end")
                    && (ctx.reqId == null || text2.contains(ctx.reqId))) {
                ctx.turnEnd = true;
                ctx.latch.countDown();
            }
        }

        @Override
        public void onFailure(WebSocket socket, Throwable t, Response r) {
            if (socket != ws) return;
            wsOpen = false;
            CountDownLatch ol = openLatch;
            if (ol != null) ol.countDown();
            ReqCtx ctx = active;
            if (ctx != null) {
                ctx.err = new Exception("ws failure: "
                        + (r != null ? "HTTP " + r.code() : String.valueOf(t.getMessage())));
                ctx.latch.countDown();
            }
        }

        @Override
        public void onClosing(WebSocket socket, int code, String reason) {
            if (socket != ws) return;
            wsOpen = false;
            try { socket.close(1000, null); } catch (Exception ignored) {}
            CountDownLatch ol = openLatch;
            if (ol != null) ol.countDown();
            ReqCtx ctx = active;
            if (ctx != null) ctx.latch.countDown();
        }

        @Override
        public void onClosed(WebSocket socket, int code, String reason) {
            if (socket != ws) return;
            wsOpen = false;
            CountDownLatch ol = openLatch;
            if (ol != null) ol.countDown();
            ReqCtx ctx = active;
            if (ctx != null) ctx.latch.countDown();
        }
    };

    private void killWs() {
        wsOpen = false;
        if (ws != null) {
            try { ws.close(1000, "done"); } catch (Exception ignored) {}
            ws = null;
        }
    }

    // Opens the shared socket if needed and waits for onOpen. Caller holds wsLock.
    private void ensureWs() throws Exception {
        if (ws != null && wsOpen) return;
        killWs();
        openLatch = new CountDownLatch(1);
        String url = "wss://api.msedgeservices.com/tts/cognitiveservices/websocket/v1"
                + "?Ocp-Apim-Subscription-Key=" + TOKEN
                + "&ConnectionId=" + UUID.randomUUID().toString().replace("-", "")
                + "&Sec-MS-GEC=" + secMsGec()
                + "&Sec-MS-GEC-Version=" + GEC_VERSION;
        ws = client.newWebSocket(new Request.Builder().url(url)
                .header("User-Agent", UA)
                .header("Origin", "chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold")
                .header("Cookie", "muid=" + UUID.randomUUID().toString().replace("-", "").toUpperCase(Locale.US) + ";")
                .header("Accept-Language", "en-US,en;q=0.9")
                .header("Pragma", "no-cache")
                .header("Cache-Control", "no-cache")
                .build(), wsListener);
        if (!openLatch.await(15, TimeUnit.SECONDS) || !wsOpen) {
            killWs();
            throw new Exception("ws open timeout");
        }
    }

    private static String xmlLang(String lang, String voice) {
        if (lang != null && lang.matches("[a-zA-Z]{2,3}(?:-[a-zA-Z0-9]{2,8})*")) return lang;
        String[] parts = String.valueOf(voice).split("-");
        return parts.length >= 2 ? parts[0] + "-" + parts[1] : "fr-FR";
    }

    private static void appendFile(File part, FileOutputStream outStream, byte[] buf) throws Exception {
        FileInputStream in = null;
        try {
            in = new FileInputStream(part);
            int n;
            while ((n = in.read(buf)) != -1) outStream.write(buf, 0, n);
        } finally {
            try { if (in != null) in.close(); } catch (Exception ignored) {}
            try { part.delete(); } catch (Exception ignored) {}
        }
    }

    private String batchSsml(JSONArray arr, int start, int end) throws Exception {
        String firstVoice = "fr-FR-DeniseNeural", firstLang = "fr-FR";
        StringBuilder body = new StringBuilder();
        boolean wrote = false;
        for (int i = start; i < end; i++) {
            JSONObject it = arr.getJSONObject(i);
            String text = it.optString("text", "").trim();
            if (text.isEmpty()) continue;
            String voice = it.optString("voice", "fr-FR-DeniseNeural");
            String rate = it.optString("rate", "+0%");
            String lang = it.optString("locale", it.optString("lang", "fr-FR"));
            if (!wrote) { firstVoice = voice; firstLang = lang; }
            if (wrote) body.append("<voice name='").append(fullVoiceName(voice)).append("'>");
            else body.append("<voice name='").append(fullVoiceName(voice)).append("'>");
            body.append("<prosody pitch='+0Hz' rate='").append(rate).append("' volume='+0%'>")
                .append(escXml(text));
            if (i + 1 < end) body.append("<break time='150ms'/>");
            body.append("</prosody></voice>");
            wrote = true;
        }
        if (!wrote) throw new Exception("empty batch");
        return "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis'"
                + " xml:lang='" + xmlLang(firstLang, firstVoice) + "'>" + body + "</speak>";
    }

    private File synthBatch(JSONArray arr, int start, int end) throws Exception {
        return synthSsml(batchSsml(arr, start, end));
    }

    private File synthBatchDirect(JSONArray arr, int start, int end) throws Exception {
        return synthSsmlDirect(batchSsml(arr, start, end));
    }

    private File synthSsmlDirect(String ssml) throws Exception {
        final ReqCtx ctx = new ReqCtx();
        final CountDownLatch directOpen = new CountDownLatch(1);
        final File out = File.createTempFile("edge-", ".mp3", getContext().getCacheDir());
        ctx.reqId = UUID.randomUUID().toString().replace("-", "");
        ctx.fos = new FileOutputStream(out);
        String url = "wss://api.msedgeservices.com/tts/cognitiveservices/websocket/v1"
                + "?Ocp-Apim-Subscription-Key=" + TOKEN
                + "&ConnectionId=" + UUID.randomUUID().toString().replace("-", "")
                + "&Sec-MS-GEC=" + secMsGec()
                + "&Sec-MS-GEC-Version=" + GEC_VERSION;
        final WebSocket socket = client.newWebSocket(new Request.Builder().url(url)
                .header("User-Agent", UA)
                .header("Origin", "chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold")
                .header("Cookie", "muid=" + UUID.randomUUID().toString().replace("-", "").toUpperCase(Locale.US) + ";")
                .header("Accept-Language", "en-US,en;q=0.9")
                .header("Pragma", "no-cache")
                .header("Cache-Control", "no-cache")
                .build(), new WebSocketListener() {
            @Override public void onOpen(WebSocket ws2, Response response) {
                ws2.send("X-Timestamp:" + timestamp()
                        + "\r\nContent-Type:application/json; charset=utf-8"
                        + "\r\nPath:speech.config\r\n\r\n"
                        + "{\"context\":{\"synthesis\":{\"audio\":{\"metadataoptions\":{"
                        + "\"sentenceBoundaryEnabled\":\"false\",\"wordBoundaryEnabled\":\"true\"},"
                        + "\"outputFormat\":\"audio-24khz-48kbitrate-mono-mp3\"}}}}\r\n");
                directOpen.countDown();
            }
            @Override public void onMessage(WebSocket ws2, ByteString bytes) {
                try {
                    byte[] b = bytes.toByteArray();
                    if (b.length < 3) return;
                    int hlen = ((b[0] & 0xff) << 8) | (b[1] & 0xff);
                    String head = new String(b, 2, hlen, "UTF-8");
                    if (head.contains("X-RequestId:") && !head.contains(ctx.reqId)) return;
                    if (b.length > 2 + hlen) {
                        ctx.fos.write(b, 2 + hlen, b.length - 2 - hlen);
                        ctx.gotAudio = true;
                    }
                } catch (Exception e) {
                    ctx.err = e;
                    ctx.latch.countDown();
                }
            }
            @Override public void onMessage(WebSocket ws2, String text2) {
                if (text2.contains("Path:turn.end") && text2.contains(ctx.reqId)) {
                    ctx.turnEnd = true;
                    ctx.latch.countDown();
                }
            }
            @Override public void onFailure(WebSocket ws2, Throwable t, Response r) {
                ctx.err = new Exception("ws failure: " + (r != null ? "HTTP " + r.code() : String.valueOf(t.getMessage())));
                directOpen.countDown();
                ctx.latch.countDown();
            }
            @Override public void onClosing(WebSocket ws2, int code, String reason) {
                try { ws2.close(1000, null); } catch (Exception ignored) {}
                directOpen.countDown();
                ctx.latch.countDown();
            }
        });
        try {
            if (!directOpen.await(15, TimeUnit.SECONDS)) throw new Exception("ws open timeout");
            socket.send("X-RequestId:" + ctx.reqId
                    + "\r\nContent-Type:application/ssml+xml\r\nX-Timestamp:" + timestamp() + "Z"
                    + "\r\nPath:ssml\r\n\r\n" + ssml);
            ctx.latch.await(Math.min(90, Math.max(20, ssml.length() / 120)), TimeUnit.SECONDS);
            try { ctx.fos.close(); } catch (Exception ignored) {}
            if (ctx.err == null && ctx.gotAudio) return out;
            out.delete();
            throw ctx.err != null ? ctx.err : new Exception("no audio received");
        } catch (Exception e) {
            try { ctx.fos.close(); } catch (Exception ignored) {}
            try { out.delete(); } catch (Exception ignored) {}
            throw e;
        } finally {
            try { socket.close(1000, "done"); } catch (Exception ignored) {}
        }
    }


    private android.speech.SpeechRecognizer speechRecognizer;
    private PluginCall pendingRecognitionCall;

    @PluginMethod
    public void recognizeSpeech(PluginCall call) {
        String lang = call.getString("lang", "fr-FR");
        if (getPermissionState("microphone") != PermissionState.GRANTED) {
            requestPermissionForAlias("microphone", call, "microphonePermissionCallback");
            return;
        }
        startSpeechRecognition(call, lang);
    }

    @PermissionCallback
    private void microphonePermissionCallback(PluginCall call) {
        if (getPermissionState("microphone") == PermissionState.GRANTED) {
            startSpeechRecognition(call, call.getString("lang", "fr-FR"));
        } else {
            call.reject("microphone permission denied");
        }
    }

    private void startSpeechRecognition(PluginCall call, String lang) {
        getActivity().runOnUiThread(() -> {
            finishSpeechRecognition(null, null);
            if (!android.speech.SpeechRecognizer.isRecognitionAvailable(getContext())) {
                call.reject("speech recognition unavailable");
                return;
            }
            pendingRecognitionCall = call;
            speechRecognizer = android.speech.SpeechRecognizer.createSpeechRecognizer(getContext());
            android.content.Intent intent = new android.content.Intent(android.speech.RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
            intent.putExtra(android.speech.RecognizerIntent.EXTRA_LANGUAGE_MODEL,
                    android.speech.RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
            intent.putExtra(android.speech.RecognizerIntent.EXTRA_LANGUAGE, lang);
            intent.putExtra(android.speech.RecognizerIntent.EXTRA_LANGUAGE_PREFERENCE, lang);
            intent.putExtra(android.speech.RecognizerIntent.EXTRA_ONLY_RETURN_LANGUAGE_PREFERENCE, lang);
            intent.putExtra(android.speech.RecognizerIntent.EXTRA_PARTIAL_RESULTS, false);
            intent.putExtra(android.speech.RecognizerIntent.EXTRA_MAX_RESULTS, 1);
            intent.putExtra(android.speech.RecognizerIntent.EXTRA_SPEECH_INPUT_MINIMUM_LENGTH_MILLIS, 800L);
            intent.putExtra(android.speech.RecognizerIntent.EXTRA_SPEECH_INPUT_COMPLETE_SILENCE_LENGTH_MILLIS, 1100L);
            intent.putExtra(android.speech.RecognizerIntent.EXTRA_SPEECH_INPUT_POSSIBLY_COMPLETE_SILENCE_LENGTH_MILLIS, 1100L);
            speechRecognizer.setRecognitionListener(new android.speech.RecognitionListener() {
                @Override public void onReadyForSpeech(android.os.Bundle params) {}
                @Override public void onBeginningOfSpeech() {}
                @Override public void onRmsChanged(float rmsdB) {}
                @Override public void onBufferReceived(byte[] buffer) {}
                @Override public void onEndOfSpeech() {}
                @Override public void onError(int error) {
                    if (error == android.speech.SpeechRecognizer.ERROR_NO_MATCH
                            || error == android.speech.SpeechRecognizer.ERROR_SPEECH_TIMEOUT) {
                        finishSpeechRecognition("", null);
                    } else {
                        finishSpeechRecognition(null, "speech error " + error);
                    }
                }
                @Override public void onResults(android.os.Bundle results) {
                    java.util.ArrayList<String> matches = results.getStringArrayList(android.speech.SpeechRecognizer.RESULTS_RECOGNITION);
                    finishSpeechRecognition(matches != null && !matches.isEmpty() ? matches.get(0) : "", null);
                }
                @Override public void onPartialResults(android.os.Bundle partialResults) {}
                @Override public void onEvent(int eventType, android.os.Bundle params) {}
            });
            try {
                speechRecognizer.startListening(intent);
            } catch (Exception e) {
                finishSpeechRecognition(null, "speech start failed: " + e.getMessage());
            }
        });
    }

    @PluginMethod
    public void cancelSpeechRecognition(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            finishSpeechRecognition(null, "cancelled");
            call.resolve();
        });
    }

    private void finishSpeechRecognition(String text, String error) {
        PluginCall pc = pendingRecognitionCall;
        pendingRecognitionCall = null;
        if (speechRecognizer != null) {
            try { speechRecognizer.stopListening(); } catch (Exception ignored) {}
            try { speechRecognizer.destroy(); } catch (Exception ignored) {}
            speechRecognizer = null;
        }
        if (pc != null) {
            if (error != null) {
                pc.reject(error);
            } else {
                JSObject out = new JSObject();
                out.put("text", text == null ? "" : text);
                pc.resolve(out);
            }
        }
    }

    private File synth(String text, String voice, String rate, String lang) throws Exception {
        String ssml = "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis'"
                + " xml:lang='" + xmlLang(lang, voice) + "'><voice name='" + fullVoiceName(voice)
                + "'><prosody pitch='+0Hz' rate='" + rate + "' volume='+0%'>"
                + escXml(text) + "</prosody></voice></speak>";
        return synthSsml(ssml);
    }

    private void pruneSynthCache() {
        try {
            File[] old = getContext().getCacheDir().listFiles((dir, name) -> name.startsWith("edge-") && name.endsWith(".mp3"));
            if (old == null) return;
            long cutoff = System.currentTimeMillis() - 5 * 60 * 1000;
            for (File f : old) {
                if (f.lastModified() < cutoff) f.delete();
            }
        } catch (Throwable ignored) {}
    }

    private File synthSsml(String ssml) throws Exception {
        pruneSynthCache();
        Exception last = null;
        synchronized (wsLock) {
            // One retry on a fresh socket covers idle-timeouts and server closes.
            for (int attempt = 0; attempt < 2; attempt++) {
                ReqCtx ctx = new ReqCtx();
                File out = File.createTempFile("edge-", ".mp3", getContext().getCacheDir());
                try {
                    ensureWs();
                    ctx.reqId = UUID.randomUUID().toString().replace("-", "");
                    ctx.fos = new FileOutputStream(out);
                    active = ctx;
                    ws.send("X-RequestId:" + ctx.reqId
                            + "\r\nContent-Type:application/ssml+xml\r\nX-Timestamp:" + timestamp() + "Z"
                            + "\r\nPath:ssml\r\n\r\n" + ssml);
                    ctx.latch.await(Math.min(90, Math.max(20, ssml.length() / 120)), TimeUnit.SECONDS);
                    ctx.fos.close();
                    if (ctx.err == null && ctx.gotAudio) return out;
                    out.delete();
                    last = ctx.err != null ? ctx.err : new Exception("no audio received");
                    // a clean turn.end with no audio is a voice issue — the socket
                    // is fine, so retrying would not help; a close/timeout mid-turn
                    // falls through to killWs() and retries on a fresh connection
                    if (ctx.err == null && ctx.turnEnd) break;
                } catch (Exception e) {
                    try { if (ctx.fos != null) ctx.fos.close(); } catch (Exception ignored) {}
                    out.delete();
                    last = e;
                } finally {
                    active = null;
                }
                killWs();
            }
        }
        throw last;
    }
}