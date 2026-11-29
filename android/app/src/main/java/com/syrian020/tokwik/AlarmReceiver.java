package com.syrian020.tokwik;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.graphics.Color;
import android.os.Build;

public class AlarmReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context ctx, Intent intent) {
        int id = intent.getIntExtra("id", 1);
        int hour = intent.getIntExtra("hour", 7);
        int minute = intent.getIntExtra("minute", 0);
        String days = intent.getStringExtra("days");
        String text = intent.getStringExtra("text");
        String label = intent.getStringExtra("label");
        String lang = intent.getStringExtra("lang");

        // reschedule next occurrence (self-repeating chain) — skip for snooze one-shots
        if (intent.getBooleanExtra("oneshot", false)) {
            int base = intent.getIntExtra("base", -1);
            if (base >= 0) {
                try {
                    ctx.getSharedPreferences("wik_alarm_sched", Context.MODE_PRIVATE).edit().remove("snz_" + base).apply();
                } catch (Exception ignored) {}
            }
        }
        if (!intent.getBooleanExtra("oneshot", false)) {
            try {
                AlarmScheduler.scheduleAlarm(ctx, id, hour, minute, days, text, label, lang);
            } catch (Exception ignored) {}
        }

        // hand ringing to the foreground service (plays sound even if activity can't open)
        try {
            Intent svc = new Intent(ctx, AlarmRingService.class);
            svc.setAction(AlarmRingService.ACTION_RING);
            svc.putExtra("id", id);
            svc.putExtra("hour", hour);
            svc.putExtra("minute", minute);
            svc.putExtra("text", text);
            svc.putExtra("label", label);
            svc.putExtra("lang", lang);
            if (android.os.Build.VERSION.SDK_INT >= 26) ctx.startForegroundService(svc);
            else ctx.startService(svc);
            return;
        } catch (Exception ignored) {}

        // fallback: full-screen intent notification -> wakes screen over lockscreen
        try {
            NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
            String chId = "wik_alarm_fs";
            if (Build.VERSION.SDK_INT >= 26) {
                NotificationChannel ch = new NotificationChannel(chId, "WiK alarm fullscreen", NotificationManager.IMPORTANCE_HIGH);
                ch.setSound(null, null);
                ch.enableVibration(true);
                ch.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
                nm.createNotificationChannel(ch);
            }
            Intent act = new Intent(ctx, AlarmActivity.class);
            act.putExtra("id", id);
            act.putExtra("hour", hour);
            act.putExtra("minute", minute);
            act.putExtra("text", text);
            act.putExtra("label", label);
            act.putExtra("lang", lang);
            act.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
            PendingIntent pi = PendingIntent.getActivity(ctx, id, act, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
            Notification.Builder b = Build.VERSION.SDK_INT >= 26 ? new Notification.Builder(ctx, chId) : new Notification.Builder(ctx);
            b.setSmallIcon(android.R.drawable.ic_lock_idle_alarm)
             .setContentTitle("⏰ WiK")
             .setContentText(label != null && !label.isEmpty() ? label : text)
             .setCategory(Notification.CATEGORY_ALARM)
             .setOngoing(true)
             .setAutoCancel(false)
             .setVisibility(Notification.VISIBILITY_PUBLIC);
            if (Build.VERSION.SDK_INT < 26) b.setPriority(Notification.PRIORITY_MAX);
            Notification n = b.build();
            n.fullScreenIntent = pi;
            n.flags |= Notification.FLAG_INSISTENT;
            nm.notify(id, n);
        } catch (Exception ignored) {}
    }
}
