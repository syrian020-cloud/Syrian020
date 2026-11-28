package com.syrian020.tokwik;

import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Paint;
import android.graphics.RectF;
import android.os.Handler;
import android.os.Looper;
import android.service.wallpaper.WallpaperService;
import android.view.SurfaceHolder;

import java.util.Calendar;

public class ClockWallpaperService extends WallpaperService {

    @Override
    public Engine onCreateEngine() {
        return new ClockEngine();
    }

    class ClockEngine extends Engine {
        private final Handler handler = new Handler(Looper.getMainLooper());
        private final Runnable drawRunnable = new Runnable() {
            @Override
            public void run() {
                drawFrame();
            }
        };
        private boolean visible = false;

        private final Paint bgPaint = new Paint();
        private final Paint facePaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint ringPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint tickPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint numPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint hourPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint minPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint secPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint dotPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint textPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint subPaint = new Paint(Paint.ANTI_ALIAS_FLAG);

        ClockEngine() {
            bgPaint.setColor(Color.rgb(8, 22, 40));
            facePaint.setColor(Color.rgb(16, 38, 61));
            facePaint.setStyle(Paint.Style.FILL);
            ringPaint.setColor(Color.rgb(212, 175, 55));
            ringPaint.setStyle(Paint.Style.STROKE);
            ringPaint.setStrokeWidth(6);
            tickPaint.setColor(Color.rgb(212, 175, 55));
            tickPaint.setStrokeWidth(4);
            numPaint.setColor(Color.rgb(240, 230, 200));
            numPaint.setTextAlign(Paint.Align.CENTER);
            hourPaint.setColor(Color.rgb(240, 230, 200));
            hourPaint.setStrokeWidth(11);
            hourPaint.setStrokeCap(Paint.Cap.ROUND);
            minPaint.setColor(Color.rgb(212, 175, 55));
            minPaint.setStrokeWidth(8);
            minPaint.setStrokeCap(Paint.Cap.ROUND);
            secPaint.setColor(Color.rgb(220, 60, 60));
            secPaint.setStrokeWidth(3);
            secPaint.setStrokeCap(Paint.Cap.ROUND);
            dotPaint.setColor(Color.rgb(220, 60, 60));
            textPaint.setColor(Color.rgb(240, 230, 200));
            textPaint.setTextAlign(Paint.Align.CENTER);
            subPaint.setColor(Color.rgb(150, 170, 190));
            subPaint.setTextAlign(Paint.Align.CENTER);
        }

        @Override
        public void onVisibilityChanged(boolean v) {
            visible = v;
            if (v) {
                drawFrame();
            } else {
                handler.removeCallbacks(drawRunnable);
            }
        }

        @Override
        public void onSurfaceDestroyed(SurfaceHolder holder) {
            visible = false;
            handler.removeCallbacks(drawRunnable);
            super.onSurfaceDestroyed(holder);
        }

        private void drawFrame() {
            SurfaceHolder holder = getSurfaceHolder();
            Canvas canvas = null;
            try {
                canvas = holder.lockCanvas();
                if (canvas != null) {
                    draw(canvas);
                }
            } finally {
                if (canvas != null) {
                    holder.unlockCanvasAndPost(canvas);
                }
            }
            handler.removeCallbacks(drawRunnable);
            if (visible) {
                handler.postDelayed(drawRunnable, 1000);
            }
        }

        private void draw(Canvas c) {
            int w = c.getWidth();
            int h = c.getHeight();
            c.drawRect(0, 0, w, h, bgPaint);

            float cx = w / 2f;
            float cy = h / 2f - h * 0.06f;
            float r = Math.min(w, h) * 0.30f;

            c.drawCircle(cx, cy, r, facePaint);
            c.drawCircle(cx, cy, r, ringPaint);

            numPaint.setTextSize(r * 0.16f);
            for (int i = 1; i <= 12; i++) {
                double ang = Math.toRadians(i * 30 - 90);
                float nx = cx + (float) (r * 0.80 * Math.cos(ang));
                float ny = cy + (float) (r * 0.80 * Math.sin(ang)) + numPaint.getTextSize() * 0.35f;
                c.drawText(String.valueOf(i), nx, ny, numPaint);
                double tang = Math.toRadians(i * 30 - 90);
                float tx1 = cx + (float) (r * 0.94 * Math.cos(tang));
                float ty1 = cy + (float) (r * 0.94 * Math.sin(tang));
                float tx2 = cx + (float) (r * 0.99 * Math.cos(tang));
                float ty2 = cy + (float) (r * 0.99 * Math.sin(tang));
                c.drawLine(tx1, ty1, tx2, ty2, tickPaint);
            }

            Calendar cal = Calendar.getInstance();
            int hh = cal.get(Calendar.HOUR_OF_DAY);
            int mm = cal.get(Calendar.MINUTE);
            int ss = cal.get(Calendar.SECOND);

            double hAng = Math.toRadians((hh % 12) * 30 + mm * 0.5 - 90);
            double mAng = Math.toRadians(mm * 6 + ss * 0.1 - 90);
            double sAng = Math.toRadians(ss * 6 - 90);

            c.drawLine(cx, cy,
                    cx + (float) (r * 0.50 * Math.cos(hAng)),
                    cy + (float) (r * 0.50 * Math.sin(hAng)), hourPaint);
            c.drawLine(cx, cy,
                    cx + (float) (r * 0.70 * Math.cos(mAng)),
                    cy + (float) (r * 0.70 * Math.sin(mAng)), minPaint);
            c.drawLine(cx, cy,
                    cx + (float) (r * 0.80 * Math.cos(sAng)),
                    cy + (float) (r * 0.80 * Math.sin(sAng)), secPaint);
            c.drawCircle(cx, cy, r * 0.04f, dotPaint);

            textPaint.setTextSize(r * 0.30f);
            String dig = String.format("%02d:%02d:%02d", hh, mm, ss);
            c.drawText(dig, cx, cy + r * 1.55f, textPaint);

            String place = getApplicationContext()
                    .getSharedPreferences("wik_wallpaper", android.content.Context.MODE_PRIVATE)
                    .getString("place", "");

            subPaint.setTextSize(r * 0.13f);
            if (!place.isEmpty()) {
                c.drawText("📍 " + place, cx, cy - r * 1.40f, subPaint);
            }
            String date = String.format("%04d-%02d-%02d",
                    cal.get(Calendar.YEAR), cal.get(Calendar.MONTH) + 1, cal.get(Calendar.DAY_OF_MONTH));
            c.drawText(date + "  •  WiK", cx, cy + r * 1.80f, subPaint);
        }
    }
}
