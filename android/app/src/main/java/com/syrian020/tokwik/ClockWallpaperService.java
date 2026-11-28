package com.syrian020.tokwik;

import android.content.SharedPreferences;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.Typeface;
import android.os.Handler;
import android.os.Looper;
import android.service.wallpaper.WallpaperService;
import android.util.Base64;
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

        private final Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint textPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint subPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private Bitmap faceBitmap = null;
        private String faceKey = "";

        ClockEngine() {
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

        private int col(String hex) {
            return Color.parseColor(hex);
        }

        private void draw(Canvas c) {
            SharedPreferences sp = getApplicationContext()
                    .getSharedPreferences("wik_wallpaper", android.content.Context.MODE_PRIVATE);
            int style = sp.getInt("style", 0);
            String place = sp.getString("place", "");
            String weatherTxt = sp.getString("weather", "");
            String wicon64 = sp.getString("wicon", "");
            Bitmap wiconBmp = null;
            if (!wicon64.isEmpty()) {
                try {
                    byte[] bytes = Base64.decode(wicon64, Base64.DEFAULT);
                    wiconBmp = BitmapFactory.decodeByteArray(bytes, 0, bytes.length);
                } catch (Exception ignored) {}
            }
            String face64 = sp.getString("face", "");

            if (!face64.equals(faceKey)) {
                faceKey = face64;
                faceBitmap = null;
                if (!face64.isEmpty()) {
                    try {
                        byte[] bytes = Base64.decode(face64, Base64.DEFAULT);
                        faceBitmap = BitmapFactory.decodeByteArray(bytes, 0, bytes.length);
                    } catch (Exception ignored) {}
                }
            }

            int w = c.getWidth();
            int h = c.getHeight();
            c.drawRect(0, 0, w, h, solid("#081628"));

            float cx = w / 2f;
            float cy = h / 2f - h * 0.04f;
            float r = Math.min(w, h) * 0.37f;

            // style params: ring, face, tick, num, hour, min, sec, dot colors
            String ringC = "#ffd166", faceC = "#19ffffff", tickC = "#ffd166", numC = "#eaf4ff";
            String hourC = "#eaf4ff", minC = "#ffd166", secC = "#ff7b7b", dotC = "#ffd166";
            boolean serif = false, is24 = false;
            if (style == 1) { // classic alarm
                ringC = "#43a047"; faceC = "#f8f4e6"; tickC = "#222222"; numC = "#1a1a2e";
                hourC = "#1a1a2e"; minC = "#1a1a2e"; secC = "#c62828"; dotC = "#1a1a2e"; serif = true;
            } else if (style == 2) { // 24h wall clock
                ringC = "#141418"; faceC = "#f4f4f6"; tickC = "#333333"; numC = "#16161c";
                hourC = "#111118"; minC = "#111118"; secC = "#c62828"; dotC = "#c62828"; is24 = true;
            }

            // alarm decorations (bells, legs, hammer)
            if (style == 1) {
                p.setStyle(Paint.Style.STROKE);
                p.setStrokeCap(Paint.Cap.ROUND);
                p.setColor(Color.rgb(136, 136, 136));
                p.setStrokeWidth(7);
                c.drawLine(cx - r * 0.55f, cy + r * 0.85f, cx - r * 0.75f, cy + r * 1.25f, p);
                c.drawLine(cx + r * 0.55f, cy + r * 0.85f, cx + r * 0.75f, cy + r * 1.25f, p);
                p.setStrokeWidth(5);
                c.drawLine(cx - r * 0.52f, cy - r * 0.72f, cx - r * 0.85f, cy - r * 1.05f, p);
                c.drawLine(cx + r * 0.52f, cy - r * 0.72f, cx + r * 0.85f, cy - r * 1.05f, p);
                p.setStyle(Paint.Style.FILL);
                p.setColor(col(ringC));
                drawBell(c, cx - r * 0.95f, cy - r * 1.15f, r * 0.42f, -28);
                drawBell(c, cx + r * 0.95f, cy - r * 1.15f, r * 0.42f, 28);
                p.setStyle(Paint.Style.STROKE);
                p.setColor(Color.rgb(170, 170, 170));
                p.setStrokeWidth(4);
                c.drawLine(cx, cy - r * 0.95f, cx, cy - r * 1.28f, p);
                p.setStyle(Paint.Style.FILL);
                p.setColor(Color.rgb(204, 204, 204));
                c.drawOval(cx - r * 0.13f, cy - r * 1.39f, cx + r * 0.13f, cy - r * 1.25f, p);
            }

            // face
            p.setStyle(Paint.Style.FILL);
            p.setColor(col(faceC));
            c.drawCircle(cx, cy, r, p);

            // custom face image
            if (faceBitmap != null) {
                c.save();
                Path clip = new Path();
                clip.addCircle(cx, cy, r, Path.Direction.CW);
                c.clipPath(clip);
                float sc = Math.max((r * 2f) / faceBitmap.getWidth(), (r * 2f) / faceBitmap.getHeight());
                float dw = faceBitmap.getWidth() * sc, dh = faceBitmap.getHeight() * sc;
                Paint bp = new Paint(Paint.ANTI_ALIAS_FLAG);
                bp.setAlpha(217);
                c.drawBitmap(faceBitmap, null, new android.graphics.RectF(cx - dw / 2, cy - dh / 2, cx + dw / 2, cy + dh / 2), bp);
                c.restore();
            }

            // ring
            p.setStyle(Paint.Style.STROKE);
            p.setColor(col(ringC));
            p.setStrokeWidth(is24 ? r * 0.09f : 6);
            c.drawCircle(cx, cy, r, p);

            // minute ticks for alarm/wall24
            if (style == 1 || style == 2) {
                p.setStrokeWidth(1.5f);
                p.setColor(Color.rgb(68, 68, 68));
                for (int i = 0; i < 60; i++) {
                    double a = Math.toRadians(i * 6 - 90);
                    c.drawLine(cx + (float) (r * 0.90 * Math.cos(a)), cy + (float) (r * 0.90 * Math.sin(a)),
                            cx + (float) (r * 0.95 * Math.cos(a)), cy + (float) (r * 0.95 * Math.sin(a)), p);
                }
            }

            // hour ticks + numerals
            Paint num = new Paint(Paint.ANTI_ALIAS_FLAG);
            num.setTextAlign(Paint.Align.CENTER);
            num.setColor(col(numC));
            num.setTextSize(r * 0.17f);
            if (serif) num.setTypeface(Typeface.SERIF);
            else num.setTypeface(Typeface.DEFAULT_BOLD);

            Paint num24 = new Paint(Paint.ANTI_ALIAS_FLAG);
            num24.setTextAlign(Paint.Align.CENTER);
            num24.setColor(Color.rgb(160, 24, 40));
            num24.setTextSize(r * 0.075f);
            num24.setTypeface(Typeface.DEFAULT_BOLD);

            for (int i = 0; i < 12; i++) {
                double a = Math.toRadians(i * 30 - 90);
                p.setStyle(Paint.Style.STROKE);
                p.setColor(col(tickC));
                p.setStrokeWidth(i % 3 == 0 ? 6 : 3);
                c.drawLine(cx + (float) (r * 0.84 * Math.cos(a)), cy + (float) (r * 0.84 * Math.sin(a)),
                        cx + (float) (r * 0.94 * Math.cos(a)), cy + (float) (r * 0.94 * Math.sin(a)), p);
                int n = i == 0 ? 12 : i;
                float nx = cx + (float) (r * 0.68 * Math.cos(a));
                float ny = cy + (float) (r * 0.68 * Math.sin(a)) + num.getTextSize() * 0.35f;
                if (faceBitmap != null) {
                    num.setColor(Color.WHITE);
                    num.setShadowLayer(r * 0.03f, 0, 0, Color.BLACK);
                } else {
                    num.setColor(col(numC));
                    num.clearShadowLayer();
                }
                c.drawText(String.valueOf(n), nx, ny, num);
                if (is24) {
                    String h24 = n == 12 ? "00" : String.valueOf(n + 12);
                    float x24 = cx + (float) (r * 0.83 * Math.cos(a));
                    float y24 = cy + (float) (r * 0.83 * Math.sin(a)) + num24.getTextSize() * 0.35f;
                    c.drawText(h24, x24, y24, num24);
                }
            }

            Calendar cal = Calendar.getInstance();
            int hh = cal.get(Calendar.HOUR_OF_DAY);
            int mm = cal.get(Calendar.MINUTE);
            int ss = cal.get(Calendar.SECOND);

            double hAng = Math.toRadians((hh % 12) * 30 + mm * 0.5 - 90);
            double mAng = Math.toRadians(mm * 6 + ss * 0.1 - 90);
            double sAng = Math.toRadians(ss * 6 - 90);

            p.setStyle(Paint.Style.STROKE);
            p.setStrokeCap(Paint.Cap.ROUND);
            if (faceBitmap != null) p.setShadowLayer(r * 0.04f, 0, 0, Color.BLACK);
            else p.clearShadowLayer();
            float hx = cx + (float) (r * 0.48 * Math.cos(hAng)), hy = cy + (float) (r * 0.48 * Math.sin(hAng));
            float mx = cx + (float) (r * 0.62 * Math.cos(mAng)), my = cy + (float) (r * 0.62 * Math.sin(mAng));
            if (faceBitmap != null) {
                p.setStrokeWidth(14);
                p.setColor(Color.rgb(8, 8, 16));
                c.drawLine(cx, cy, hx, hy, p);
                p.setStrokeWidth(10);
                c.drawLine(cx, cy, mx, my, p);
                p.setStrokeWidth(9);
                p.setColor(Color.rgb(245, 245, 245));
                c.drawLine(cx, cy, hx, hy, p);
                p.setStrokeWidth(6);
                c.drawLine(cx, cy, mx, my, p);
            } else {
                p.setStrokeWidth(11);
                p.setColor(col(hourC));
                c.drawLine(cx, cy, hx, hy, p);
                p.setStrokeWidth(8);
                p.setColor(col(minC));
                c.drawLine(cx, cy, mx, my, p);
            }
            p.setStrokeWidth(3);
            p.setColor(col(secC));
            c.drawLine(cx, cy, cx + (float) (r * 0.78 * Math.cos(sAng)), cy + (float) (r * 0.78 * Math.sin(sAng)), p);
            p.clearShadowLayer();
            p.setStyle(Paint.Style.FILL);
            p.setColor(col(dotC));
            c.drawCircle(cx, cy, r * 0.045f, p);

            textPaint.setTextSize(r * 0.28f);
            String dig = String.format("%02d:%02d:%02d", hh, mm, ss);
            c.drawText(dig, cx, cy + r * 1.55f, textPaint);



            subPaint.setTextSize(r * 0.12f);
            float py = cy - r * 1.45f;
            if (!place.isEmpty()) {
                c.drawText(place, cx, py, subPaint);
            }
            if (!weatherTxt.isEmpty()) {
                Paint wp = new Paint(Paint.ANTI_ALIAS_FLAG);
                wp.setColor(Color.rgb(255, 209, 102));
                wp.setTextAlign(Paint.Align.CENTER);
                wp.setTextSize(r * 0.15f);
                wp.setTypeface(Typeface.DEFAULT_BOLD);
                float wy = py + r * 0.24f;
                float iconSz = r * 0.20f;
                float txOff = 0;
                if (wiconBmp != null) txOff = iconSz * 0.6f;
                c.drawText(weatherTxt, cx + txOff, wy, wp);
                if (wiconBmp != null) {
                    float txtW = wp.measureText(weatherTxt);
                    float leftEdge = cx + txOff - txtW / 2f;
                    float ix = leftEdge - iconSz - r * 0.05f;
                    c.drawBitmap(wiconBmp, null,
                            new android.graphics.RectF(ix, wy - iconSz * 0.85f, ix + iconSz, wy + iconSz * 0.15f), wp);
                }
            }
            String date = String.format("%04d-%02d-%02d",
                    cal.get(Calendar.YEAR), cal.get(Calendar.MONTH) + 1, cal.get(Calendar.DAY_OF_MONTH));
            c.drawText(date + "  •  WiK", cx, cy + r * 1.80f, subPaint);
        }

        private void drawBell(Canvas c, float bx, float by, float br, float deg) {
            c.save();
            c.translate(bx, by);
            c.rotate(deg);
            Path path = new Path();
            path.addArc(-br, -br, br, br, 180, 180);
            path.close();
            c.drawPath(path, p);
            c.restore();
        }

        private Paint solid(String hex) {
            Paint pp = new Paint();
            pp.setColor(Color.parseColor(hex));
            return pp;
        }
    }
}
