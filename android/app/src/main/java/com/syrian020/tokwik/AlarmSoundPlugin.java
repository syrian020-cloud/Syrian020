package com.syrian020.tokwik;

import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.media.RingtoneManager;
import android.net.Uri;
import android.os.Build;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import androidx.activity.result.ActivityResult;

@CapacitorPlugin(name = "AlarmSound")
public class AlarmSoundPlugin extends Plugin {

    private SharedPreferences prefs() {
        return getContext().getSharedPreferences("wik_alarm_sound", Context.MODE_PRIVATE);
    }

    @PluginMethod
    public void pickRingtone(PluginCall call) {
        try {
            Intent intent = new Intent(RingtoneManager.ACTION_RINGTONE_PICKER);
            intent.putExtra(RingtoneManager.EXTRA_RINGTONE_TYPE, RingtoneManager.TYPE_ALARM);
            intent.putExtra(RingtoneManager.EXTRA_RINGTONE_TITLE, "WiK alarm");
            String existing = prefs().getString("ringtone", null);
            if (existing != null) {
                intent.putExtra(RingtoneManager.EXTRA_RINGTONE_EXISTING_URI, Uri.parse(existing));
            }
            startActivityForResult(call, intent, "ringtoneResult");
        } catch (Exception e) {
            call.reject("no picker: " + e.getMessage());
        }
    }

    @ActivityCallback
    private void ringtoneResult(PluginCall call, ActivityResult result) {
        Uri uri = null;
        if (result.getData() != null) {
            uri = result.getData().getParcelableExtra(RingtoneManager.EXTRA_RINGTONE_PICKED_URI);
        }
        if (uri != null) {
            prefs().edit().putString("ringtone", uri.toString()).apply();
        } else {
            // "Silent" chosen or nothing — clear custom ringtone
            prefs().edit().remove("ringtone").apply();
        }
        ensureChannelSync();
        JSObject ret = new JSObject();
        ret.put("ringtone", uri != null ? uri.toString() : "");
        call.resolve(ret);
    }

    @PluginMethod
    public void pickAudioFile(PluginCall call) {
        try {
            Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT);
            intent.addCategory(Intent.CATEGORY_OPENABLE);
            intent.setType("audio/*");
            intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION);
            startActivityForResult(call, intent, "audioFileResult");
        } catch (Exception e) {
            call.reject("no picker: " + e.getMessage());
        }
    }

    @ActivityCallback
    private void audioFileResult(PluginCall call, ActivityResult result) {
        try {
            Uri uri = null;
            if (result.getData() != null) uri = result.getData().getData();
            if (uri != null) {
                try {
                    getContext().getContentResolver().takePersistableUriPermission(uri, Intent.FLAG_GRANT_READ_URI_PERMISSION);
                } catch (Exception ignored) {}
                prefs().edit().putString("ringtone", uri.toString()).apply();
            }
            ensureChannelSync();
            JSObject ret = new JSObject();
            ret.put("ringtone", uri != null ? uri.toString() : "");
            call.resolve(ret);
        } catch (Exception e) {
            call.reject("result err: " + e.getMessage());
        }
    }

    @PluginMethod
    public void setVibrate(PluginCall call) {
        boolean v = Boolean.TRUE.equals(call.getBoolean("on", true));
        prefs().edit().putBoolean("vibrate", v).apply();
        ensureChannelSync();
        call.resolve();
    }

    @PluginMethod
    public void useDefault(PluginCall call) {
        prefs().edit().remove("ringtone").apply();
        ensureChannelSync();
        call.resolve();
    }

    @PluginMethod
    public void getSettings(PluginCall call) {
        JSObject ret = new JSObject();
        ret.put("ringtone", prefs().getString("ringtone", ""));
        ret.put("vibrate", prefs().getBoolean("vibrate", true));
        call.resolve(ret);
    }

    private void ensureChannelSync() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationManager nm = getContext().getSystemService(NotificationManager.class);
            nm.deleteNotificationChannel("wik_alarm");
            NotificationChannel ch = new NotificationChannel("wik_alarm", "WiK Alarms", NotificationManager.IMPORTANCE_HIGH);
            boolean vibrate = prefs().getBoolean("vibrate", true);
            ch.enableVibration(vibrate);
            if (vibrate) {
                ch.setVibrationPattern(new long[]{0, 500, 300, 500, 300, 500});
            }
            String rt = prefs().getString("ringtone", null);
            if (rt != null && !rt.isEmpty()) {
                ch.setSound(Uri.parse(rt), new android.media.AudioAttributes.Builder()
                        .setUsage(android.media.AudioAttributes.USAGE_ALARM)
                        .setContentType(android.media.AudioAttributes.CONTENT_TYPE_SONIFICATION)
                        .build());
            }
            nm.createNotificationChannel(ch);
        }
    }

    @Override
    public void load() {
        ensureChannelSync();
    }
}
