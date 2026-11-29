package com.syrian020.tokwik;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
  @Override
  public void onCreate(Bundle savedInstanceState) {
    try {
      Class<?> cls = Class.forName(getPackageName() + ".EdgeTTSPlugin");
      if (com.getcapacitor.Plugin.class.isAssignableFrom(cls)) {
        registerPlugin(cls.asSubclass(com.getcapacitor.Plugin.class));
      }
      Class<?> wcls = Class.forName(getPackageName() + ".WallpaperPlugin");
      if (com.getcapacitor.Plugin.class.isAssignableFrom(wcls)) {
        registerPlugin(wcls.asSubclass(com.getcapacitor.Plugin.class));
      }
      Class<?> acls = Class.forName(getPackageName() + ".AlarmSoundPlugin");
      if (com.getcapacitor.Plugin.class.isAssignableFrom(acls)) {
        registerPlugin(acls.asSubclass(com.getcapacitor.Plugin.class));
      }
      Class<?> awcls = Class.forName(getPackageName() + ".AlarmWakePlugin");
      if (com.getcapacitor.Plugin.class.isAssignableFrom(awcls)) {
        registerPlugin(awcls.asSubclass(com.getcapacitor.Plugin.class));
      }
    } catch (Exception ignored) {}
    super.onCreate(savedInstanceState);
  }
}
