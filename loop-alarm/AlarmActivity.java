package com.syrian020.loop;

import android.app.Activity;
import android.app.KeyguardManager;
import android.app.NotificationManager;
import android.content.Context;
import android.content.Intent;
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
            wl = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "loop:alarmring");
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
        LinearLayout row = new LinearLayout(this);
        row.setOrientation(LinearLayout.HORIZONTAL);
        row.setGravity(Gravity.CENTER);
        LinearLayout.LayoutParams rowLp = new LinearLayout.LayoutParams(LinearLayout.LayoutParams.WRAP_CONTENT, LinearLayout.LayoutParams.WRAP_CONTENT);
        rowLp.setMargins(0, 80, 0, 0);
        row.setLayoutParams(rowLp);

        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(LinearLayout.LayoutParams.WRAP_CONTENT, LinearLayout.LayoutParams.WRAP_CONTENT);
        lp.setMargins(16, 0, 16, 0);
        stop.setLayoutParams(lp);
        stop.setMinWidth(300);
        stop.setMinHeight(130);
        stop.setPadding(50, 24, 50, 24);
        row.addView(stop);

        Button snooze = new Button(this);
        snooze.setText(lang.equals("ar") ? "😴 غفوة 5 دقائق" : lang.equals("fr") ? "😴 Répéter 5 min" : "😴 Snooze 5 min");
        snooze.setTextSize(16);
        snooze.setTextColor(Color.WHITE);
        snooze.setTypeface(Typeface.DEFAULT_BOLD);
        GradientDrawable bg2 = new GradientDrawable();
        bg2.setColor(Color.rgb(230, 145, 30));
        bg2.setCornerRadius(60);
        snooze.setBackground(bg2);
        LinearLayout.LayoutParams lp2 = new LinearLayout.LayoutParams(LinearLayout.LayoutParams.WRAP_CONTENT, LinearLayout.LayoutParams.WRAP_CONTENT);
        lp2.setMargins(16, 0, 16, 0);
        snooze.setLayoutParams(lp2);
        snooze.setMinWidth(420);
        snooze.setMinHeight(130);
        snooze.setPadding(40, 24, 40, 24);
        snooze.setSingleLine(true);
        row.addView(snooze);

        root.addView(row);

        snooze.setOnClickListener(v -> {
            try {
                AlarmScheduler.snooze(this, id, 5, getIntent().getStringExtra("text"), label, lang);
            } catch (Exception ignored) {}
            try { AlarmRingService.forceStopRinging(); } catch (Exception ignored) {}
            try {
                Intent svc = new Intent(this, AlarmRingService.class);
                svc.setAction(AlarmRingService.ACTION_SNOOZE);
                svc.putExtra("id", id);
                svc.putExtra("text", getIntent().getStringExtra("text"));
                svc.putExtra("label", label);
                svc.putExtra("lang", lang);
                startService(svc);
            } catch (Exception ignored) {}
            stopped = true;
            try { if (wl != null && wl.isHeld()) wl.release(); } catch (Exception ignored) {}
            try {
                NotificationManager nm2 = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
                nm2.cancel(id);
                nm2.cancel(900000 + (id % 100000));
            } catch (Exception ignored) {}
            finish();
        });

        Button review = new Button(this);
        review.setText(lang.equals("ar") ? "\uD83C\uDFAE ابدأ المراجعة" : lang.equals("fr") ? "\uD83C\uDFAE Reviser" : "\uD83C\uDFAE Start review");
        review.setTextSize(18);
        review.setTextColor(Color.WHITE);
        GradientDrawable bgR = new GradientDrawable();
        bgR.setColor(Color.rgb(30, 90, 60));
        bgR.setCornerRadius(40);
        review.setBackground(bgR);
        LinearLayout.LayoutParams lpR = new LinearLayout.LayoutParams(LinearLayout.LayoutParams.WRAP_CONTENT, LinearLayout.LayoutParams.WRAP_CONTENT);
        lpR.topMargin = 30;
        lpR.gravity = android.view.Gravity.CENTER;
        review.setLayoutParams(lpR);
        review.setPadding(50, 20, 50, 20);
        root.addView(review);
        final int rid = id;
        review.setOnClickListener(v -> {
            stopAndFinish(rid);
            try {
                Intent launch = getPackageManager().getLaunchIntentForPackage(getPackageName());
                if (launch != null) {
                    launch.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
                    startActivity(launch);
                }
            } catch (Exception ignored) {}
        });

        setContentView(root);

        stop.setOnClickListener(v -> stopAndFinish(id));

        // auto stop after 3 minutes
        handler.postDelayed(() -> stopAndFinish(id), 3 * 60 * 1000L);
    }

    private void stopAndFinish(int id) {
        stopped = true;
        try { AlarmRingService.forceStopRinging(); } catch (Exception ignored) {}
        try {
            Intent svc = new Intent(this, AlarmRingService.class);
            svc.setAction(AlarmRingService.ACTION_STOP);
            startService(svc);
        } catch (Exception ignored) {}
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
