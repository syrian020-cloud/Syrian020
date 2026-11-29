package com.syrian020.tokwik;

import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "AlarmWake")
public class AlarmWakePlugin extends Plugin {

    @PluginMethod
    public void schedule(PluginCall call) {
        try {
            int id = call.getInt("id");
            int hour = call.getInt("hour");
            int minute = call.getInt("minute");
            String days = call.getString("days", "");
            String text = call.getString("text", "");
            String label = call.getString("label", "");
            String lang = call.getString("lang", "ar");
            AlarmScheduler.scheduleAlarm(getContext(), id, hour, minute, days, text, label, lang);
            call.resolve();
        } catch (Exception e) {
            call.reject("schedule failed: " + e.getMessage());
        }
    }

    @PluginMethod
    public void cancel(PluginCall call) {
        try {
            int id = call.getInt("id");
            AlarmScheduler.cancelAlarm(getContext(), id);
            call.resolve();
        } catch (Exception e) {
            call.reject("cancel failed: " + e.getMessage());
        }
    }
}
