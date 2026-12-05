package com.syrian020.jeux;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
  @Override
  public void onCreate(Bundle savedInstanceState) {
    super.onCreate(savedInstanceState);
    // Microsoft Edge TTS websocket requires an Edge user-agent; append the
    // Edg/ token so in-app neural voice synthesis is accepted by the server.
    try {
      android.webkit.WebSettings s = getBridge().getWebView().getSettings();
      String ua = s.getUserAgentString();
      if (!ua.contains("Edg/")) s.setUserAgentString(ua + " Edg/143.0.3650.75");
    } catch (Exception ignored) {}
  }
}
