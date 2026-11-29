package com.syrian020.tokwik;

import android.Manifest;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;

import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;

import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.util.ArrayList;

@CapacitorPlugin(name = "Voice")
public class VoicePlugin extends Plugin {

  private SpeechRecognizer sr;
  private final Handler main = new Handler(Looper.getMainLooper());

  @PluginMethod
  public void listen(PluginCall call) {
    if (ContextCompat.checkSelfPermission(getContext(), Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
      ActivityCompat.requestPermissions(getActivity(), new String[]{Manifest.permission.RECORD_AUDIO}, 9917);
      call.reject("perm");
      return;
    }
    final String lang = call.getString("lang", "ar-SY");
    main.post(() -> {
      try {
        if (sr != null) { try { sr.destroy(); } catch (Exception ignored) {} sr = null; }
        if (!SpeechRecognizer.isRecognitionAvailable(getContext())) { call.reject("unavailable"); return; }
        sr = SpeechRecognizer.createSpeechRecognizer(getContext());
        final boolean[] finished = {false};
        final Runnable timeout = () -> {
          if (!finished[0]) {
            finished[0] = true;
            try { sr.cancel(); } catch (Exception ignored) {}
            com.getcapacitor.JSObject r = new com.getcapacitor.JSObject();
            r.put("text", "");
            call.resolve(r);
          }
        };
        main.postDelayed(timeout, 9000);
        sr.setRecognitionListener(new RecognitionListener() {
          private void done(String text) {
            if (finished[0]) return;
            finished[0] = true;
            main.removeCallbacks(timeout);
            com.getcapacitor.JSObject r = new com.getcapacitor.JSObject();
            r.put("text", text == null ? "" : text);
            call.resolve(r);
          }
          @Override public void onResults(Bundle results) {
            ArrayList<String> m = results.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
            done(m != null && !m.isEmpty() ? m.get(0) : "");
          }
          @Override public void onError(int error) { done(""); }
          @Override public void onReadyForSpeech(Bundle params) {}
          @Override public void onBeginningOfSpeech() {}
          @Override public void onRmsChanged(float rmsdB) {}
          @Override public void onBufferReceived(byte[] buffer) {}
          @Override public void onEndOfSpeech() {}
          @Override public void onPartialResults(Bundle partialResults) {}
          @Override public void onEvent(int eventType, Bundle params) {}
        });
        Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE, lang);
        i.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, false);
        i.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 1);
        sr.startListening(i);
      } catch (Exception e) {
        call.reject("err: " + e.getMessage());
      }
    });
  }

  @PluginMethod
  public void stop(PluginCall call) {
    main.post(() -> {
      try { if (sr != null) { sr.destroy(); sr = null; } } catch (Exception ignored) {}
      call.resolve();
    });
  }
}
