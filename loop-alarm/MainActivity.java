package com.syrian020.loop;

import android.os.Bundle;
import android.util.Log;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
  @Override
  public void onCreate(Bundle savedInstanceState) {
    try {
      registerPlugin(AlarmWakePlugin.class);
      Log.i("LOOP", "AlarmWakePlugin registered");
    } catch (Throwable t) {
      Log.e("LOOP", "AlarmWakePlugin registration failed", t);
    }
    super.onCreate(savedInstanceState);
  }
}
