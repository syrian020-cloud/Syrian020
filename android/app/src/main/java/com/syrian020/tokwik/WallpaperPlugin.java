package com.syrian020.tokwik;

import android.app.WallpaperManager;
import android.content.ComponentName;
import android.content.Intent;

import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "Wallpaper")
public class WallpaperPlugin extends Plugin {

    @PluginMethod
    public void setAppts(PluginCall call) {
        String json = call.getString("json", "[]");
        String alarms = call.getString("alarms", "[]");
        getContext().getSharedPreferences("wik_wallpaper", android.content.Context.MODE_PRIVATE)
                .edit().putString("appts", json).putString("alarms", alarms).apply();
        call.resolve();
    }

    @PluginMethod
    public void hourly(PluginCall call) {
        boolean on = call.getBoolean("on", false);
        getContext().getSharedPreferences("wik_wallpaper", android.content.Context.MODE_PRIVATE)
                .edit().putString("autospeak", on ? "1" : "0").apply();
        Intent i = new Intent(getContext(), HourlySpeakService.class);
        try {
            if (android.os.Build.VERSION.SDK_INT >= 26) getContext().startForegroundService(i);
            else getContext().startService(i);
        } catch (Exception e) {
            call.reject("svc: " + e.getMessage());
            return;
        }
        call.resolve();
    }

    @PluginMethod
    public void setStyle(PluginCall call) {
        int style = call.getInt("style", 0);
        String face = call.getString("face", "");
        String lang = call.getString("lang", "");
        android.content.SharedPreferences.Editor ed = getContext().getSharedPreferences("wik_wallpaper", android.content.Context.MODE_PRIVATE)
                .edit().putInt("style", style).putString("face", face);
        if (!lang.isEmpty()) ed.putString("lang", lang);
        ed.apply();
        call.resolve();
    }

    @PluginMethod
    public void setVoice(PluginCall call) {
        boolean useEdge = call.getBoolean("useEdge", true);
        String va = call.getString("voiceAr", "");
        String vf = call.getString("voiceFr", "");
        String ve = call.getString("voiceEn", "");
        getContext().getSharedPreferences("wik_wallpaper", android.content.Context.MODE_PRIVATE)
                .edit()
                .putString("useedge", useEdge ? "1" : "0")
                .putString("ev_ar", va).putString("ev_fr", vf).putString("ev_en", ve)
                .apply();
        call.resolve();
    }

    @PluginMethod
    public void setWeather(PluginCall call) {
        String txt = call.getString("txt", "");
        String icon = call.getString("icon", "");
        String spk = call.getString("spk", "");
        getContext().getSharedPreferences("wik_wallpaper", android.content.Context.MODE_PRIVATE)
                .edit().putString("weather", txt).putString("wicon", icon).putString("wspk", spk).apply();
        call.resolve();
    }

    @PluginMethod
    public void setPlace(PluginCall call) {
        String name = call.getString("name", "");
        getContext().getSharedPreferences("wik_wallpaper", android.content.Context.MODE_PRIVATE)
                .edit().putString("place", name).apply();
        call.resolve();
    }

    @PluginMethod
    public void keepScreenOn(PluginCall call) {
        final boolean on = call.getBoolean("on", true);
        getActivity().runOnUiThread(() -> {
            if (on) getActivity().getWindow().addFlags(android.view.WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            else getActivity().getWindow().clearFlags(android.view.WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            call.resolve();
        });
    }

    @PluginMethod
    public void authenticate(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            try {
                androidx.biometric.BiometricPrompt prompt = new androidx.biometric.BiometricPrompt(getActivity(),
                        androidx.core.content.ContextCompat.getMainExecutor(getContext()),
                        new androidx.biometric.BiometricPrompt.AuthenticationCallback() {
                            @Override public void onAuthenticationSucceeded(androidx.biometric.BiometricPrompt.AuthenticationResult result) {
                                call.resolve();
                            }
                            @Override public void onAuthenticationError(int code, CharSequence err) {
                                call.reject("auth: " + err);
                            }
                            @Override public void onAuthenticationFailed() {}
                        });
                androidx.biometric.BiometricPrompt.PromptInfo info = new androidx.biometric.BiometricPrompt.PromptInfo.Builder()
                        .setTitle("WiK")
                        .setSubtitle("Unlock display clock")
                        .setAllowedAuthenticators(androidx.biometric.BiometricManager.Authenticators.BIOMETRIC_WEAK
                                | androidx.biometric.BiometricManager.Authenticators.DEVICE_CREDENTIAL)
                        .build();
                prompt.authenticate(info);
            } catch (Exception e) {
                call.reject("bio: " + e.getMessage());
            }
        });
    }

    @PluginMethod
    public void lockTask(PluginCall call) {
        final boolean on = call.getBoolean("on", true);
        getActivity().runOnUiThread(() -> {
            try {
                if (on) getActivity().startLockTask();
                else getActivity().stopLockTask();
            } catch (Exception ignored) {}
            call.resolve();
        });
    }

    @PluginMethod
    public void setLive(PluginCall call) {
        try {
            Intent intent = new Intent(WallpaperManager.ACTION_CHANGE_LIVE_WALLPAPER);
            intent.putExtra(WallpaperManager.EXTRA_LIVE_WALLPAPER_COMPONENT,
                    new ComponentName(getContext().getPackageName(), ClockWallpaperService.class.getName()));
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            getContext().startActivity(intent);
            call.resolve();
        } catch (Exception e) {
            try {
                Intent intent = new Intent(WallpaperManager.ACTION_LIVE_WALLPAPER_CHOOSER);
                intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                getContext().startActivity(intent);
                call.resolve();
            } catch (Exception e2) {
                call.reject("no wallpaper picker");
            }
        }
    }
}
