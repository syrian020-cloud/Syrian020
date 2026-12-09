package com.syrian020.zeekai;

import android.os.Bundle;
import android.util.Log;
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
  }
}
