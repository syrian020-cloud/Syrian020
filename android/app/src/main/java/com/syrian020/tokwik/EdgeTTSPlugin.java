package com.syrian020.tokwik;

import android.media.MediaPlayer;

import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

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

@CapacitorPlugin(name = "EdgeTTS")
public class EdgeTTSPlugin extends Plugin {

  @PluginMethod
  public void speak(PluginCall call) {
    final String url = call.getString("url");
    final String config = call.getString("config");
    final String ssml = call.getString("ssml");
    if (url == null || config == null || ssml == null) {
      call.reject("missing params");
      return;
    }
    new Thread(() -> {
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
      WebSocket ws = client.newWebSocket(req, new WebSocketListener() {
        @Override public void onOpen(WebSocket webSocket, Response response) {
          webSocket.send(config);
          webSocket.send(ssml);
        }
        @Override public void onMessage(WebSocket webSocket, String text) {
          if (text.contains("Path:turn.end")) {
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
        try { lock.wait(25000); } catch (InterruptedException ignored) {}
      }
      try { ws.close(1000, null); } catch (Exception ignored) {}
      client.dispatcher().executorService().shutdown();
      final byte[] mp3 = audio.toByteArray();
      if (!failed[0] && mp3.length > 200) {
        getActivity().runOnUiThread(() -> {
          try {
            File f = File.createTempFile("edgetts", ".mp3", getContext().getCacheDir());
            FileOutputStream fos = new FileOutputStream(f);
            fos.write(mp3);
            fos.close();
            MediaPlayer mp = new MediaPlayer();
            mp.setDataSource(f.getAbsolutePath());
            mp.setOnCompletionListener(m -> { m.release(); f.delete(); call.resolve(); });
            mp.setOnErrorListener((m, what, extra) -> { m.release(); f.delete(); call.reject("play error"); return true; });
            mp.prepare();
            mp.start();
          } catch (Exception e) {
            call.reject("play: " + e.getMessage());
          }
        });
      } else {
        call.reject(failed[0] ? "ws failure" : "no audio");
      }
    }).start();
  }
}
