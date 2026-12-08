package com.syrian020.loop;

import android.os.Bundle;
import android.util.Log;
import com.getcapacitor.BridgeActivity;
import com.syrian020.tts.EdgeTtsPlugin;

public class MainActivity extends BridgeActivity {
  @Override
  public void onCreate(Bundle savedInstanceState) {
    try {
      registerPlugin(EdgeTtsPlugin.class);
      Log.i("LOOP", "EdgeTtsPlugin registered");
    } catch (Throwable t) {
      Log.e("LOOP", "EdgeTtsPlugin registration failed", t);
    }
    try {
      registerPlugin(AlarmWakePlugin.class);
      Log.i("LOOP", "AlarmWakePlugin registered");
    } catch (Throwable t) {
      Log.e("LOOP", "AlarmWakePlugin registration failed", t);
    }
    super.onCreate(savedInstanceState);
  }
}
