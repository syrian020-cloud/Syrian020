package com.syrian020.tokwik;

import android.content.Context;
import android.media.MediaPlayer;
import android.os.Handler;
import android.os.Looper;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.util.concurrent.TimeUnit;

import okhttp3.OkHttpClient;
import okhttp3.Request;
import okhttp3.Response;
import okhttp3.WebSocket;
import okhttp3.WebSocketListener;
import okio.ByteString;

public class EdgeSynth {
    public interface Callback { void onDone(boolean ok); }
    private static MediaPlayer current = null;
    public static synchronized boolean isPlaying() {
        try { return current != null && current.isPlaying(); } catch (Exception e) { return false; }
    }
    public static synchronized void stop() {
        try { if (current != null) { current.stop(); current.release(); } } catch (Exception ignored) {}
        current = null;
    }

    static String hex32() {
        StringBuilder s = new StringBuilder();
        String chars = "0123456789abcdef";
        for (int i = 0; i < 32; i++) s.append(chars.charAt((int) (Math.random() * 16)));
        return s.toString();
    }

    static String escXml(String s) {
        return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace("\"", "&quot;");
    }

    public static void speak(Context ctx, String text, String voice, Callback cb) {
        new Thread(() -> {
            try {
                String gec = EdgeGec.gecV2();
                String conn = hex32();
                String url = "wss://speech.platform.bing.com/consumer/speech/synthesize/readaloud/edge/v1?TrustedClientToken=" + EdgeGec.TOKEN +
                        "&Sec-MS-GEC=" + gec + "&Sec-MS-GEC-Version=2-143.0.3650.75&ConnectionId=" + conn;
                String ts2 = new java.text.SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'", java.util.Locale.US).format(new java.util.Date());
                String configMsg = "X-Timestamp:" + ts2 + "\r\nContent-Type:application/json; charset=utf-8\r\nPath:speech.config\r\n\r\n{\"context\":{\"synthesis\":{\"audio\":{\"metadataoptions\":{\"sentenceBoundaryEnabled\":\"false\",\"wordBoundaryEnabled\":\"false\"},\"outputFormat\":\"audio-24khz-48kbitrate-mono-mp3\"}}}}";
                String ssmlBody = "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='en-US'><voice name='" + voice + "'><prosody pitch='+0%' rate='+0%'>" + escXml(text) + "</prosody></voice></speak>";
                String ssmlMsg = "X-RequestId:" + hex32() + "\r\nContent-Type:application/ssml+xml\r\nX-Timestamp:" + ts2 + "\r\nPath:ssml\r\n\r\n" + ssmlBody;

                final ByteArrayOutputStream audio = new ByteArrayOutputStream();
                final Object lock = new Object();
                final boolean[] done = {false};
                final boolean[] failed = {false};
                OkHttpClient client = new OkHttpClient.Builder()
                        .readTimeout(0, TimeUnit.MILLISECONDS)
                        .build();
                Request req = new Request.Builder().url(url)
                        .header("Origin", "chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold")
                        .header("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0")
                        .header("Pragma", "no-cache")
                        .header("Cache-Control", "no-cache")
                        .build();
                final String configF = configMsg, ssmlF = ssmlMsg;
                WebSocket ws = client.newWebSocket(req, new WebSocketListener() {
                    @Override public void onOpen(WebSocket webSocket, Response response) {
                        webSocket.send(configF);
                        webSocket.send(ssmlF);
                    }
                    @Override public void onMessage(WebSocket webSocket, String text2) {
                        if (text2.contains("Path:turn.end")) {
                            synchronized (lock) { done[0] = true; lock.notify(); }
                            webSocket.close(1000, null);
                        }
                    }
                    @Override public void onMessage(WebSocket webSocket, ByteString bytes) {
                        byte[] arr = bytes.toByteArray();
                        if (arr.length > 2) {
                            int hl = ((arr[0] & 0xff) << 8) | (arr[1] & 0xff);
                            if (2 + hl <= arr.length) {
                                String head = new String(arr, 2, hl);
                                if (head.contains("Path:audio") && arr.length > 2 + hl) {
                                    audio.write(arr, 2 + hl, arr.length - 2 - hl);
                                }
                            }
                        }
                    }
                    @Override public void onFailure(WebSocket webSocket, Throwable t, Response r) {
                        synchronized (lock) { failed[0] = true; done[0] = true; lock.notify(); }
                    }
                    @Override public void onClosed(WebSocket webSocket, int code, String reason) {
                        synchronized (lock) { done[0] = true; lock.notify(); }
                    }
                });
                synchronized (lock) {
                    try { lock.wait(20000); } catch (InterruptedException ignored) {}
                }
                try { ws.close(1000, null); } catch (Exception ignored) {}
                client.dispatcher().executorService().shutdown();
                final byte[] mp3 = audio.toByteArray();
                if (!failed[0] && mp3.length > 200) {
                    new Handler(Looper.getMainLooper()).post(() -> {
                        try {
                            File f = File.createTempFile("wikedge", ".mp3", ctx.getCacheDir());
                            FileOutputStream fos = new FileOutputStream(f);
                            fos.write(mp3);
                            fos.close();
                            stop();
                            MediaPlayer mp = new MediaPlayer();
                            mp.setDataSource(f.getAbsolutePath());
                            mp.setOnCompletionListener(m -> { synchronized (EdgeSynth.class) { if (current == m) current = null; } m.release(); f.delete(); cb.onDone(true); });
                            mp.setOnErrorListener((m, what, extra) -> { synchronized (EdgeSynth.class) { if (current == m) current = null; } m.release(); f.delete(); cb.onDone(false); return true; });
                            mp.prepare();
                            mp.start();
                            synchronized (EdgeSynth.class) { current = mp; }
                        } catch (Exception e) {
                            cb.onDone(false);
                        }
                    });
                } else {
                    cb.onDone(false);
                }
            } catch (Exception e) {
                cb.onDone(false);
            }
        }).start();
    }
}
