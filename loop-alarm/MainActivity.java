package com.syrian020.loop;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
  @Override
  public void onCreate(Bundle savedInstanceState) {
    try {
      Class<?> awcls = Class.forName(getPackageName() + ".AlarmWakePlugin");
      if (com.getcapacitor.Plugin.class.isAssignableFrom(awcls)) {
        registerPlugin(awcls.asSubclass(com.getcapacitor.Plugin.class));
      }
    } catch (Exception ignored) {}
    super.onCreate(savedInstanceState);
  }
}
