package com.syrian020.loop;

import android.app.AlarmManager;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.PowerManager;
import android.provider.Settings;

import com.getcapacitor.JSObject;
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
    public void check(PluginCall call) {
        boolean exact = true;
        if (Build.VERSION.SDK_INT >= 31) {
            AlarmManager am = (AlarmManager) getContext().getSystemService(Context.ALARM_SERVICE);
            exact = am.canScheduleExactAlarms();
        }
        boolean batt = false;
        try {
            PowerManager pm = (PowerManager) getContext().getSystemService(Context.POWER_SERVICE);
            batt = pm.isIgnoringBatteryOptimizations(getContext().getPackageName());
        } catch (Exception ignored) {}
        JSObject ret = new JSObject();
        ret.put("exact", exact);
        ret.put("battery", batt);
        call.resolve(ret);
    }

    @PluginMethod
    public void openExactSettings(PluginCall call) {
        try {
            if (Build.VERSION.SDK_INT >= 31) {
                Intent i = new Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM, Uri.parse("package:" + getContext().getPackageName()));
                i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                getContext().startActivity(i);
            } else {
                Intent i = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + getContext().getPackageName()));
                i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                getContext().startActivity(i);
            }
        } catch (Exception ignored) {}
        call.resolve();
    }

    @PluginMethod
    public void openBatterySettings(PluginCall call) {
        try {
            Intent i = new Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS, Uri.parse("package:" + getContext().getPackageName()));
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            getContext().startActivity(i);
        } catch (Exception ignored) {}
        call.resolve();
    }

    @PluginMethod
    public void scheduleOnce(PluginCall call) {
        try {
            int id = call.getInt("id");
            long at = call.getLong("at");
            String text = call.getString("text", "");
            String label = call.getString("label", "");
            String lang = call.getString("lang", "ar");
            AlarmScheduler.scheduleOnceAt(getContext(), id, at, text, label, lang);
            call.resolve();
        } catch (Exception e) {
            call.reject("scheduleOnce failed: " + e.getMessage());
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
