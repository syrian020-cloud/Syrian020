package com.syrian020.tokwik;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.Service;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.ServiceInfo;
import android.os.Build;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.PowerManager;
import android.speech.tts.TextToSpeech;

import java.util.Calendar;
import java.util.Locale;

public class HourlySpeakService extends Service {

    private final Handler handler = new Handler(Looper.getMainLooper());
    private TextToSpeech tts;
    private boolean ttsReady = false;
    private int lastHour = -1;
    private PowerManager.WakeLock wl;

    private static final String[] ARO = {"","الواحدة","الثانية","الثالثة","الرابعة","الخامسة","السادسة","السابعة","الثامنة","التاسعة","العاشرة","الحادية عشرة","الثانية عشرة"};
    private static final String[] FRN = {"zéro","une","deux","trois","quatre","cinq","six","sept","huit","neuf","dix","onze","douze"};
    private static final String[] ENN = {"zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve"};

    private final Runnable tick = new Runnable() {
        @Override
        public void run() {
            try {
                Calendar cal = Calendar.getInstance();
                int hh = cal.get(Calendar.HOUR_OF_DAY), mm = cal.get(Calendar.MINUTE);
                boolean nyMidnight = cal.get(Calendar.MONTH) == 0 && cal.get(Calendar.DAY_OF_MONTH) == 1 && hh == 0;
                if (mm == 0 && hh != lastHour && nyMidnight) {
                    lastHour = hh;
                    speakHour(hh);
                }
                checkAppts();
            } catch (Exception ignored) {}
            handler.postDelayed(this, 15000);
        }
    };

    private String arSfx(int h) { return h < 12 ? "صباحاً" : h < 14 ? "ظهراً" : "مساءً"; }

    private String hourText(int hh, String lang) {
        int h12 = hh % 12 == 0 ? 12 : hh % 12;
        if (lang.equals("ar")) return "الساعة الآن " + ARO[h12] + " تماماً " + arSfx(hh);
        if (lang.equals("en")) return "It's " + ENN[h12] + " o'clock" + (hh < 12 ? " AM" : " PM");
        if (hh == 0) return "Il est minuit";
        if (hh == 12) return "Il est midi";
        return "Il est " + FRN[h12] + " heures";
    }

    private final java.util.Set<String> spokenAppts = new java.util.HashSet<>();

    private void checkAppts() {
        try {
            SharedPreferences prefs = getApplicationContext().getSharedPreferences("wik_wallpaper", MODE_PRIVATE);
            String json = prefs.getString("appts", "[]");
            org.json.JSONArray arr = new org.json.JSONArray(json);
            long now = System.currentTimeMillis();
            String lang = prefs.getString("lang", "fr");
            for (int i = 0; i < arr.length(); i++) {
                org.json.JSONObject a = arr.getJSONObject(i);
                String key = a.getString("date") + "T" + a.getString("time");
                if (spokenAppts.contains(key)) continue;
                String[] dp = a.getString("date").split("-");
                String[] tp = a.getString("time").split(":");
                Calendar at = Calendar.getInstance();
                at.set(Integer.parseInt(dp[0]), Integer.parseInt(dp[1]) - 1, Integer.parseInt(dp[2]),
                        Integer.parseInt(tp[0]), Integer.parseInt(tp[1]), 0);
                int rem = a.optInt("remind", 0);
                long exactMs = at.getTimeInMillis();
                long preMs = exactMs - rem * 60000L;
                boolean hitPre = rem > 0 && now >= preMs && now - preMs < 5 * 60000L && !spokenAppts.contains(key + "_pre");
                boolean hitExact = now >= exactMs && now - exactMs < 5 * 60000L && !spokenAppts.contains(key + "_exact");
                if (hitPre || hitExact) {
                    String label = a.optString("label", "");
                    String when;
                    if (hitExact) {
                        spokenAppts.add(key + "_exact");
                        when = lang.equals("ar") ? " الآن" : lang.equals("en") ? " now" : " maintenant";
                    } else {
                        spokenAppts.add(key + "_pre");
                        String dur;
                        if (rem >= 60 && rem % 60 == 0) {
                            int h = rem / 60;
                            dur = lang.equals("ar") ? " بعد " + (h == 24 ? "24 ساعة" : h + " ساعة")
                                    : lang.equals("en") ? " in " + h + (h > 1 ? " hours" : " hour")
                                    : " dans " + h + (h > 1 ? " heures" : " heure");
                        } else {
                            dur = lang.equals("ar") ? " بعد " + rem + " دقيقة"
                                    : lang.equals("en") ? " in " + rem + " minutes"
                                    : " dans " + rem + " minutes";
                        }
                        when = dur;
                    }
                    String txt;
                    if (lang.equals("ar")) {
                        txt = "تذكير بموعد" + (label.isEmpty() ? "" : ": " + label) + when;
                    } else if (lang.equals("en")) {
                        txt = "Appointment reminder" + (label.isEmpty() ? "" : ": " + label) + when;
                    } else {
                        txt = "Rappel de rendez-vous" + (label.isEmpty() ? "" : " : " + label) + when;
                    }
                    speakAny(txt, lang);
                }
            }
        } catch (Exception ignored) {}
    }

    private void speakAny(String txt, String lang) {
        SharedPreferences prefs = getApplicationContext().getSharedPreferences("wik_wallpaper", MODE_PRIVATE);
        boolean useEdge = !"0".equals(prefs.getString("useedge", "1"));
        if (useEdge) {
            String voice = prefs.getString("ev_" + lang, "");
            if (voice.isEmpty()) voice = lang.equals("ar") ? "ar-SY-AmanyNeural" : lang.equals("en") ? "en-US-JennyNeural" : "fr-FR-DeniseNeural";
            EdgeSynth.speak(getApplicationContext(), txt, voice, ok -> {
                if (!ok && tts != null && ttsReady) {
                    setTtsLang(lang);
                    tts.speak(txt, TextToSpeech.QUEUE_FLUSH, null, "wik_appt");
                }
            });
        } else if (tts != null && ttsReady) {
            setTtsLang(lang);
            tts.speak(txt, TextToSpeech.QUEUE_FLUSH, null, "wik_appt");
        }
    }

    private void speakHour(int hh) {
        SharedPreferences prefs = getApplicationContext().getSharedPreferences("wik_wallpaper", MODE_PRIVATE);
        String lang = prefs.getString("lang", "fr");
        String txt = hourText(hh, lang);
        Calendar cal = Calendar.getInstance();
        if (cal.get(Calendar.MONTH) == 0 && cal.get(Calendar.DAY_OF_MONTH) == 1) {
            txt += lang.equals("ar") ? " كل عام وأنتم بخير!" : lang.equals("en") ? " Happy New Year!" : " Bonne année !";
        }
        final String finalTxt = txt;
        boolean useEdge = !"0".equals(prefs.getString("useedge", "1"));
        if (useEdge) {
            String voice = prefs.getString("ev_" + lang, "");
            if (voice.isEmpty()) voice = lang.equals("ar") ? "ar-SY-AmanyNeural" : lang.equals("en") ? "en-US-JennyNeural" : "fr-FR-DeniseNeural";
            EdgeSynth.speak(getApplicationContext(), finalTxt, voice, ok -> {
                if (!ok && tts != null && ttsReady) {
                    setTtsLang(lang);
                    tts.speak(finalTxt, TextToSpeech.QUEUE_FLUSH, null, "wik_hr");
                }
            });
        } else if (tts != null && ttsReady) {
            setTtsLang(lang);
            tts.speak(finalTxt, TextToSpeech.QUEUE_FLUSH, null, "wik_hr");
        }
    }

    private void setTtsLang(String lang) {
        try {
            Locale loc = lang.equals("ar") ? new Locale("ar") : lang.equals("en") ? Locale.ENGLISH : Locale.FRENCH;
            tts.setLanguage(loc);
        } catch (Exception ignored) {}
    }

    @Override
    public void onCreate() {
        super.onCreate();
        try {
            PowerManager pm = (PowerManager) getSystemService(POWER_SERVICE);
            wl = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "wik:hourly");
            wl.acquire(12 * 60 * 60 * 1000L);
        } catch (Exception ignored) {}
        NotificationManager nm = getSystemService(NotificationManager.class);
        String chId = "wik_hourly";
        if (Build.VERSION.SDK_INT >= 26) {
            nm.createNotificationChannel(new NotificationChannel(chId, "WiK hourly", NotificationManager.IMPORTANCE_MIN));
        }
        Notification n = null;
        if (Build.VERSION.SDK_INT >= 26) {
            n = new Notification.Builder(this, chId)
                    .setContentTitle("WiK")
                    .setContentText("Hourly clock announcement active")
                    .setSmallIcon(android.R.drawable.ic_lock_idle_alarm)
                    .build();
        } else {
            n = new Notification.Builder(this)
                    .setContentTitle("WiK")
                    .setContentText("Hourly clock announcement active")
                    .setSmallIcon(android.R.drawable.ic_lock_idle_alarm)
                    .build();
        }
        try {
            if (Build.VERSION.SDK_INT >= 34) {
                startForeground(42, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE);
            } else if (Build.VERSION.SDK_INT >= 29) {
                startForeground(42, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_MANIFEST);
            } else {
                startForeground(42, n);
            }
        } catch (Exception e) {
            try { startForeground(42, n); } catch (Exception ignored) {}
        }
        tts = new TextToSpeech(getApplicationContext(), st -> ttsReady = st == TextToSpeech.SUCCESS);
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        handler.removeCallbacks(tick);
        handler.postDelayed(tick, 3000);
        return START_STICKY;
    }

    @Override
    public void onDestroy() {
        handler.removeCallbacks(tick);
        try { if (wl != null && wl.isHeld()) wl.release(); } catch (Exception ignored) {}
        try { if (tts != null) tts.shutdown(); } catch (Exception ignored) {}
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent intent) { return null; }
}
