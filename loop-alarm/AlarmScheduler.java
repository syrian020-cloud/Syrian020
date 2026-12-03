package com.syrian020.loop;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;

import org.json.JSONObject;

import java.util.Calendar;

public class AlarmScheduler {

    static SharedPreferences prefs(Context ctx) {
        return ctx.getSharedPreferences("wik_alarm_sched", Context.MODE_PRIVATE);
    }

    public static long nextTime(int hour, int minute, String daysCsv) {
        Calendar now = Calendar.getInstance();
        for (int add = 0; add < 8; add++) {
            Calendar c = Calendar.getInstance();
            c.add(Calendar.DAY_OF_YEAR, add);
            c.set(Calendar.HOUR_OF_DAY, hour);
            c.set(Calendar.MINUTE, minute);
            c.set(Calendar.SECOND, 0);
            c.set(Calendar.MILLISECOND, 0);
            if (c.getTimeInMillis() <= now.getTimeInMillis() + 1500) continue;
            if (daysCsv != null && !daysCsv.isEmpty()) {
                int jsDay = c.get(Calendar.DAY_OF_WEEK) - 1; // 0=Sunday
                if (!daysCsv.contains(String.valueOf(jsDay))) continue;
            }
            return c.getTimeInMillis();
        }
        return now.getTimeInMillis() + 24 * 3600 * 1000L;
    }

    public static void scheduleAlarm(Context ctx, int id, int hour, int minute, String daysCsv, String text, String label, String lang) {
        try {
            JSONObject o = new JSONObject();
            o.put("hour", hour); o.put("minute", minute); o.put("days", daysCsv == null ? "" : daysCsv);
            o.put("text", text == null ? "" : text); o.put("label", label == null ? "" : label);
            o.put("lang", lang == null ? "ar" : lang);
            prefs(ctx).edit().putString("a_" + id, o.toString()).apply();
        } catch (Exception ignored) {}
        long at = nextTime(hour, minute, daysCsv);
        Intent i = new Intent(ctx, AlarmReceiver.class);
        i.putExtra("id", id);
        i.putExtra("hour", hour);
        i.putExtra("minute", minute);
        i.putExtra("days", daysCsv == null ? "" : daysCsv);
        i.putExtra("text", text == null ? "" : text);
        i.putExtra("label", label == null ? "" : label);
        i.putExtra("lang", lang == null ? "ar" : lang);
        PendingIntent pi = PendingIntent.getBroadcast(ctx, id, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        Intent show = new Intent(ctx, MainActivity.class);
        PendingIntent showPi = PendingIntent.getActivity(ctx, 0, show, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
        am.setAlarmClock(new AlarmManager.AlarmClockInfo(at, showPi), pi);
    }

    public static void scheduleOnceAt(Context ctx, int id, long at, String text, String label, String lang) {
        java.util.Calendar c = java.util.Calendar.getInstance();
        c.setTimeInMillis(at);
        Intent i = new Intent(ctx, AlarmReceiver.class);
        i.putExtra("id", id);
        i.putExtra("hour", c.get(java.util.Calendar.HOUR_OF_DAY));
        i.putExtra("minute", c.get(java.util.Calendar.MINUTE));
        i.putExtra("days", "");
        i.putExtra("text", text == null ? "" : text);
        i.putExtra("label", label == null ? "" : label);
        i.putExtra("lang", lang == null ? "ar" : lang);
        i.putExtra("oneshot", true);
        PendingIntent pi = PendingIntent.getBroadcast(ctx, id, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        Intent show = new Intent(ctx, MainActivity.class);
        PendingIntent showPi = PendingIntent.getActivity(ctx, 0, show, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
        am.setAlarmClock(new AlarmManager.AlarmClockInfo(at, showPi), pi);
    }

    public static void snooze(Context ctx, int baseId, int minutes, String text, String label, String lang) {
        int id = (baseId + 300000) % 2000000000 + 1;
        java.util.Calendar c = java.util.Calendar.getInstance();
        c.add(java.util.Calendar.MINUTE, minutes);
        Intent i = new Intent(ctx, AlarmReceiver.class);
        i.putExtra("id", id);
        i.putExtra("hour", c.get(java.util.Calendar.HOUR_OF_DAY));
        i.putExtra("minute", c.get(java.util.Calendar.MINUTE));
        i.putExtra("days", "");
        i.putExtra("text", text == null ? "" : text);
        i.putExtra("label", label == null ? "" : label);
        i.putExtra("lang", lang == null ? "ar" : lang);
        i.putExtra("oneshot", true);
        PendingIntent pi = PendingIntent.getBroadcast(ctx, id, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        Intent show = new Intent(ctx, MainActivity.class);
        PendingIntent showPi = PendingIntent.getActivity(ctx, 0, show, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
        am.setAlarmClock(new AlarmManager.AlarmClockInfo(c.getTimeInMillis(), showPi), pi);
    }

    public static void cancelAlarm(Context ctx, int id) {
        Intent i = new Intent(ctx, AlarmReceiver.class);
        PendingIntent pi = PendingIntent.getBroadcast(ctx, id, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
        am.cancel(pi);
        prefs(ctx).edit().remove("a_" + id).apply();
    }

    public static void rescheduleAll(Context ctx) {
        java.util.Map<String, ?> all = prefs(ctx).getAll();
        for (java.util.Map.Entry<String, ?> e : all.entrySet()) {
            try {
                if (!e.getKey().startsWith("a_")) continue;
                int id = Integer.parseInt(e.getKey().substring(2));
                JSONObject o = new JSONObject((String) e.getValue());
                long at = nextTime(o.getInt("hour"), o.getInt("minute"), o.optString("days", ""));
                Intent i = new Intent(ctx, AlarmReceiver.class);
                i.putExtra("id", id);
                i.putExtra("hour", o.getInt("hour"));
                i.putExtra("minute", o.getInt("minute"));
                i.putExtra("days", o.optString("days", ""));
                i.putExtra("text", o.optString("text", ""));
                i.putExtra("label", o.optString("label", ""));
                i.putExtra("lang", o.optString("lang", "ar"));
                PendingIntent pi = PendingIntent.getBroadcast(ctx, id, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
                Intent show = new Intent(ctx, MainActivity.class);
                PendingIntent showPi = PendingIntent.getActivity(ctx, 0, show, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
                AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
                am.setAlarmClock(new AlarmManager.AlarmClockInfo(at, showPi), pi);
            } catch (Exception ignored) {}
        }
    }
}
