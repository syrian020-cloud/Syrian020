package com.syrian020.zeekai;

import android.os.Bundle;
import android.util.Log;
import android.webkit.WebSettings;
import com.getcapacitor.BridgeActivity;
import com.syrian020.tts.EdgeTtsPlugin;

public class MainActivity extends BridgeActivity {
  @Override
  public void onCreate(Bundle savedInstanceState) {
    try {
      registerPlugin(EdgeTtsPlugin.class);
      Log.i("zeekAI", "EdgeTtsPlugin registered");
    } catch (Throwable t) {
      Log.e("zeekAI", "EdgeTtsPlugin registration failed", t);
    }
    super.onCreate(savedInstanceState);
    try {
      if (getBridge() != null && getBridge().getWebView() != null) {
        getBridge().getWebView().clearCache(true);
        getBridge().getWebView().getSettings().setCacheMode(WebSettings.LOAD_NO_CACHE);
      }
    } catch (Throwable t) {
      Log.w("zeekAI", "WebView cache setup failed", t);
    }
  }
}
