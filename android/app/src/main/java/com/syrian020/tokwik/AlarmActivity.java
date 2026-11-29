package com.syrian020.tokwik;

import android.app.Activity;
import android.app.KeyguardManager;
import android.app.NotificationManager;
import android.content.Context;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.media.AudioAttributes;
import android.media.MediaPlayer;
import android.media.RingtoneManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.PowerManager;
import android.speech.tts.TextToSpeech;
import android.view.Gravity;
import android.view.View;
import android.view.WindowManager;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.TextView;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;

public class AlarmActivity extends Activity {
    private MediaPlayer player;
    private TextToSpeech tts;
    private final Handler handler = new Handler();
    private PowerManager.WakeLock wl;
    private boolean stopped = false;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        if (Build.VERSION.SDK_INT >= 27) {
            setShowWhenLocked(true);
            setTurnScreenOn(true);
            KeyguardManager km = (KeyguardManager) getSystemService(Context.KEYGUARD_SERVICE);
            if (km != null) km.requestDismissKeyguard(this, null);
        } else {
            getWindow().addFlags(WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED
                    | WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON
                    | WindowManager.LayoutParams.FLAG_DISMISS_KEYGUARD);
        }
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        try {
            PowerManager pm = (PowerManager) getSystemService(Context.POWER_SERVICE);
            wl = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "wik:alarmring");
            wl.acquire(4 * 60 * 1000L);
        } catch (Exception ignored) {}

        final int id = getIntent().getIntExtra("id", 1);
        final String text = getIntent().getStringExtra("text") != null ? getIntent().getStringExtra("text") : "";
        final String label = getIntent().getStringExtra("label") != null ? getIntent().getStringExtra("label") : "";
        final String lang = getIntent().getStringExtra("lang") != null ? getIntent().getStringExtra("lang") : "ar";

        // UI
        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setGravity(Gravity.CENTER);
        root.setBackgroundColor(Color.rgb(8, 14, 28));
        root.setPadding(40, 60, 40, 60);

        TextView icon = new TextView(this);
        icon.setText("⏰");
        icon.setTextSize(64);
        icon.setGravity(Gravity.CENTER);
        root.addView(icon);

        TextView time = new TextView(this);
        time.setText(new SimpleDateFormat("HH:mm", Locale.US).format(new Date()));
        time.setTextColor(Color.WHITE);
        time.setTextSize(72);
        time.setTypeface(Typeface.DEFAULT_BOLD);
        time.setGravity(Gravity.CENTER);
        time.setPadding(0, 30, 0, 10);
        root.addView(time);

        if (!label.isEmpty()) {
            TextView lab = new TextView(this);
            lab.setText(label);
            lab.setTextColor(Color.rgb(123, 224, 255));
            lab.setTextSize(26);
            lab.setGravity(Gravity.CENTER);
            root.addView(lab);
        }

        Button stop = new Button(this);
        stop.setText(lang.equals("ar") ? "إيقاف" : lang.equals("fr") ? "Arrêter" : "Stop");
        stop.setTextSize(24);
        stop.setTextColor(Color.WHITE);
        stop.setTypeface(Typeface.DEFAULT_BOLD);
        GradientDrawable bg = new GradientDrawable();
        bg.setColor(Color.rgb(200, 40, 60));
        bg.setCornerRadius(60);
        stop.setBackground(bg);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(LinearLayout.LayoutParams.WRAP_CONTENT, LinearLayout.LayoutParams.WRAP_CONTENT);
        lp.setMargins(0, 80, 0, 0);
        lp.width = 480; lp.height = 140;
        stop.setLayoutParams(lp);
        root.addView(stop);

        setContentView(root);

        // ringtone loop
        try {
            String custom = getSharedPreferences("wik_alarm_sound", Context.MODE_PRIVATE).getString("ringtone", null);
            Uri uri = custom != null ? Uri.parse(custom) : RingtoneManager.getDefaultUri(RingtoneManager.TYPE_ALARM);
            if (uri == null) uri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_RINGTONE);
            player = new MediaPlayer();
            player.setDataSource(this, uri);
            player.setAudioAttributes(new AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_ALARM)
                    .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                    .build());
            player.setLooping(true);
            player.prepare();
            player.start();
        } catch (Exception ignored) {}

        // speak the precomposed phrase — strip emoji/symbols, Edge neural voice with TTS fallback
        final String spoken = text == null ? "" : text.replaceAll("[^\\p{L}\\p{N}\\p{P}\\p{Z}]", "").replaceAll("\\s+", " ").trim();
        tts = new TextToSpeech(this, st -> {});
        handler.postDelayed(() -> {
            if (stopped || spoken.isEmpty()) return;
            String voice = lang.equals("ar") ? "ar-SY-AmanyNeural" : lang.equals("en") ? "en-US-JennyNeural" : "fr-FR-DeniseNeural";
            try {
                String pv = getSharedPreferences("wik_wallpaper", Context.MODE_PRIVATE).getString("ev_" + lang, "");
                if (!pv.isEmpty()) voice = pv;
            } catch (Exception ignored) {}
            EdgeSynth.speak(getApplicationContext(), spoken, voice, ok -> {
                if (!ok && !stopped && tts != null) {
                    try {
                        Locale loc = lang.equals("ar") ? new Locale("ar") : lang.equals("fr") ? Locale.FRENCH : Locale.ENGLISH;
                        tts.setLanguage(loc);
                        tts.speak(spoken, TextToSpeech.QUEUE_FLUSH, null, "wik_ring");
                    } catch (Exception ignored) {}
                }
            });
        }, 1000);

        stop.setOnClickListener(v -> stopAndFinish(id));

        // auto stop after 3 minutes
        handler.postDelayed(() -> stopAndFinish(id), 3 * 60 * 1000L);
    }

    private void stopAndFinish(int id) {
        stopped = true;
        try { if (player != null) { player.stop(); player.release(); player = null; } } catch (Exception ignored) {}
        try { if (tts != null) { tts.stop(); tts.shutdown(); tts = null; } } catch (Exception ignored) {}
        try { if (wl != null && wl.isHeld()) wl.release(); } catch (Exception ignored) {}
        try {
            NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
            nm.cancel(id);
        } catch (Exception ignored) {}
        finish();
    }

    @Override
    protected void onDestroy() {
        if (!stopped) stopAndFinish(getIntent().getIntExtra("id", 1));
        super.onDestroy();
    }
}
