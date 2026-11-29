package com.syrian020.tokwik;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.media.AudioAttributes;
import android.media.MediaPlayer;
import android.media.RingtoneManager;
import android.net.Uri;
import android.os.Build;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.PowerManager;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.speech.tts.TextToSpeech;

import java.util.Locale;

/**
 * Foreground service that actually PLAYS the alarm — like sa3a's solution:
 * looping sound + vibration + spoken phrase, independent of any activity,
 * plus the full-screen notification that opens AlarmActivity over the lockscreen.
 */
public class AlarmRingService extends Service {

    static volatile AlarmRingService instance;

    /** Same-process hard stop — used by AlarmActivity so nothing depends on IPC delivery. */
    static void forceStopRinging() {
        AlarmRingService i = instance;
        if (i != null) i.shutdown();
    }

    static final String ACTION_RING = "com.syrian020.tokwik.RING";
    static final String ACTION_STOP = "com.syrian020.tokwik.STOP_RING";
    static final String ACTION_SNOOZE = "com.syrian020.tokwik.SNOOZE_RING";
    static final String CHANNEL = "wik_alarm_ring";

    private MediaPlayer mp;
    private Vibrator vib;
    private PowerManager.WakeLock wl;
    private TextToSpeech tts;
    private final Handler handler = new Handler(Looper.getMainLooper());
    private boolean stopped = false;

    @Override
    public IBinder onBind(Intent intent) { return null; }

    @Override
    public void onCreate() {
        super.onCreate();
        instance = this;
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        if (intent == null || ACTION_STOP.equals(intent.getAction())) {
            shutdown();
            return START_NOT_STICKY;
        }
        if (ACTION_SNOOZE.equals(intent.getAction())) {
            try {
                AlarmScheduler.snooze(this,
                        intent.getIntExtra("id", 1), 5,
                        intent.getStringExtra("text"),
                        intent.getStringExtra("label"),
                        intent.getStringExtra("lang"));
            } catch (Exception ignored) {}
            shutdown();
            return START_NOT_STICKY;
        }
        int id = intent.getIntExtra("id", 1);
        String label = intent.getStringExtra("label");
        if (label == null) label = "";
        String text = intent.getStringExtra("text");
        if (text == null) text = "";
        String lang = intent.getStringExtra("lang");
        if (lang == null) lang = "ar";
        int hour = intent.getIntExtra("hour", 0);
        int minute = intent.getIntExtra("minute", 0);

        postForeground(id, label, hour, minute, text, lang);
        acquireWake();
        startSound();
        startVibrate();
        speakDelayed(text, lang);
        handler.postDelayed(this::shutdown, 3 * 60 * 1000);
        return START_STICKY;
    }

    private void postForeground(int id, String label, int hour, int minute, String text, String lang) {
        NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationChannel ch = new NotificationChannel(CHANNEL, "WiK Alarms", NotificationManager.IMPORTANCE_HIGH);
            ch.setSound(null, null);
            ch.setBypassDnd(true);
            ch.enableVibration(false);
            ch.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
            nm.createNotificationChannel(ch);
        }

        Intent open = new Intent(this, AlarmActivity.class);
        open.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        open.putExtra("id", id);
        open.putExtra("hour", hour);
        open.putExtra("minute", minute);
        open.putExtra("text", text);
        open.putExtra("label", label);
        open.putExtra("lang", lang);
        PendingIntent fullScreen = PendingIntent.getActivity(this, id, open,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

        Intent stop = new Intent(this, AlarmRingService.class);
        stop.setAction(ACTION_STOP);
        PendingIntent stopPi = PendingIntent.getService(this, id + 500000, stop,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

        String stopLabel = lang.equals("ar") ? "⏹ إيقاف" : lang.equals("fr") ? "⏹ Arrêter" : "⏹ Stop";
        String snoozeLabel = lang.equals("ar") ? "😴 غفوة 5 دقائق" : lang.equals("fr") ? "😴 Répéter 5 min" : "😴 Snooze 5 min";
        Intent snz = new Intent(this, AlarmRingService.class);
        snz.setAction(ACTION_SNOOZE);
        snz.putExtra("id", id);
        snz.putExtra("text", text);
        snz.putExtra("label", label);
        snz.putExtra("lang", lang);
        PendingIntent snoozePi = PendingIntent.getService(this, id + 700000, snz,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        Notification.Builder b = Build.VERSION.SDK_INT >= 26 ? new Notification.Builder(this, CHANNEL) : new Notification.Builder(this);
        b.setSmallIcon(android.R.drawable.ic_lock_idle_alarm)
         .setContentTitle(label.isEmpty() ? "⏰ WiK" : "⏰ " + label)
         .setContentText(lang.equals("ar") ? "المنبه يرن" : lang.equals("fr") ? "L'alarme sonne" : "Alarm ringing")
         .setCategory(Notification.CATEGORY_ALARM)
         .setOngoing(true)
         .setVisibility(Notification.VISIBILITY_PUBLIC)
         .setFullScreenIntent(fullScreen, true)
         .setContentIntent(fullScreen)
         .addAction(0, stopLabel, stopPi)
         .addAction(0, snoozeLabel, snoozePi);
        if (Build.VERSION.SDK_INT < 26) b.setPriority(Notification.PRIORITY_MAX);

        int nid = 900000 + (id % 100000);
        try {
            if (Build.VERSION.SDK_INT >= 29) {
                startForeground(nid, b.build(), android.content.pm.ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE);
            } else {
                startForeground(nid, b.build());
            }
        } catch (Exception e) {
            try { startForeground(nid, b.build()); } catch (Exception ignored) {}
        }
    }

    private void acquireWake() {
        try {
            PowerManager pm = (PowerManager) getSystemService(Context.POWER_SERVICE);
            wl = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "wik:ring");
            wl.acquire(4 * 60 * 1000L);
        } catch (Exception ignored) {}
    }

    private void startSound() {
        try {
            String custom = getSharedPreferences("wik_alarm_sound", Context.MODE_PRIVATE).getString("ringtone", null);
            Uri uri = custom != null ? Uri.parse(custom) : RingtoneManager.getDefaultUri(RingtoneManager.TYPE_ALARM);
            if (uri == null) uri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_RINGTONE);
            mp = new MediaPlayer();
            mp.setDataSource(this, uri);
            mp.setAudioAttributes(new AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_ALARM)
                    .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                    .build());
            mp.setLooping(true);
            mp.prepare();
            mp.start();
        } catch (Exception ignored) {}
    }

    private void startVibrate() {
        try {
            vib = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
            if (vib != null && vib.hasVibrator()) {
                long[] pattern = {0, 600, 300, 600, 300};
                if (Build.VERSION.SDK_INT >= 26) vib.vibrate(VibrationEffect.createWaveform(pattern, 0));
                else vib.vibrate(pattern, 0);
            }
        } catch (Exception ignored) {}
    }

    private void speakDelayed(String text, String lang) {
        final String spoken = text == null ? "" : text.replaceAll("[^\\p{L}\\p{N}\\p{P}\\p{Z}]", "").replaceAll("\\s+", " ").trim();
        if (spoken.isEmpty()) return;
        final TextToSpeech[] ttsHolder = new TextToSpeech[1];
        tts = new TextToSpeech(getApplicationContext(), st -> {});
        ttsHolder[0] = tts;
        handler.postDelayed(() -> {
            if (stopped) return;
            String voice = lang.equals("ar") ? "ar-SY-AmanyNeural" : lang.equals("en") ? "en-US-JennyNeural" : "fr-FR-DeniseNeural";
            try {
                String pv = getSharedPreferences("wik_wallpaper", Context.MODE_PRIVATE).getString("ev_" + lang, "");
                if (!pv.isEmpty()) voice = pv;
            } catch (Exception ignored) {}
            final TextToSpeech fb = ttsHolder[0];
            EdgeSynth.speak(getApplicationContext(), spoken, voice, ok -> {
                if (!ok && !stopped && fb != null) {
                    try {
                        Locale loc = lang.equals("ar") ? new Locale("ar") : lang.equals("fr") ? Locale.FRENCH : Locale.ENGLISH;
                        fb.setLanguage(loc);
                        fb.speak(spoken, TextToSpeech.QUEUE_FLUSH, null, "wik_ring");
                    } catch (Exception ignored) {}
                }
            });
        }, 1000);
    }

    private synchronized void shutdown() {
        if (stopped) return;
        stopped = true;
        try { if (mp != null) { mp.stop(); mp.release(); mp = null; } } catch (Exception ignored) {}
        try { if (vib != null) vib.cancel(); } catch (Exception ignored) {}
        try { if (tts != null) { tts.stop(); tts.shutdown(); tts = null; } } catch (Exception ignored) {}
        try { EdgeSynth.stop(); } catch (Exception ignored) {}
        try { if (wl != null && wl.isHeld()) wl.release(); } catch (Exception ignored) {}
        try { stopForeground(true); } catch (Exception ignored) {}
        stopSelf();
    }

    @Override
    public void onDestroy() {
        if (!stopped) shutdown();
        if (instance == this) instance = null;
        super.onDestroy();
    }
}
