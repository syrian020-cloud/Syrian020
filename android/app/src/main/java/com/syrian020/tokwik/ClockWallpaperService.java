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
import android.speech.tts.TextToSpeech;
import android.view.MotionEvent;
import java.util.Locale;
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
        private TextToSpeech tts = null;
        private boolean ttsReady = false;
        private float timeSpeakX = -1, timeSpeakY = -1, weatherSpeakX = -1, weatherSpeakY = -1, dateSpeakX = -1, dateSpeakY = -1, speakR = 0;
        private float[][] snow = null;
        private final java.util.List<float[]> sparks = new java.util.ArrayList<>();
        private final java.util.Random nyRand = new java.util.Random();
        private String nySpokenKey = "";
        private boolean nyFest() {
            Calendar c = Calendar.getInstance();
            int m = c.get(Calendar.MONTH), d = c.get(Calendar.DAY_OF_MONTH);
            return (m == 11 && d == 31) || (m == 0 && d == 1);
        }
        private void drawNyFx(Canvas c, int w, int h) {
            if (snow == null) {
                snow = new float[70][4];
                for (int i = 0; i < snow.length; i++) {
                    snow[i][0] = nyRand.nextFloat() * w;
                    snow[i][1] = nyRand.nextFloat() * h;
                    snow[i][2] = 2f + nyRand.nextFloat() * 5f;
                    snow[i][3] = 1.5f + nyRand.nextFloat() * 3.5f;
                }
            }
            Paint fp = new Paint(Paint.ANTI_ALIAS_FLAG);
            fp.setStyle(Paint.Style.FILL);
            for (float[] f : snow) {
                f[1] += f[3];
                f[0] += (nyRand.nextFloat() - 0.5f) * 1.6f;
                if (f[1] > h + 8) { f[1] = -8; f[0] = nyRand.nextFloat() * w; }
                fp.setColor(Color.argb(120 + (int)(f[2] * 18), 255, 255, 255));
                c.drawCircle(f[0], f[1], f[2] * 0.55f, fp);
            }
            if (nyRand.nextInt(14) == 0 && sparks.size() < 90) {
                float fx = nyRand.nextFloat() * w, fy = nyRand.nextFloat() * h * 0.45f + 40;
                int[] cols = {Color.rgb(255,209,102), Color.rgb(255,110,156), Color.rgb(123,224,255), Color.rgb(182,255,158)};
                int col = cols[nyRand.nextInt(cols.length)];
                for (int i = 0; i < 22; i++) {
                    double a = nyRand.nextFloat() * Math.PI * 2;
                    double sp = 3 + nyRand.nextFloat() * 7;
                    sparks.add(new float[]{fx, fy, (float)(Math.cos(a)*sp), (float)(Math.sin(a)*sp), 12 + nyRand.nextFloat() * 10, col});
                }
            }
            for (int i = sparks.size() - 1; i >= 0; i--) {
                float[] sp2 = sparks.get(i);
                sp2[0] += sp2[2]; sp2[1] += sp2[3]; sp2[3] += 0.09f; sp2[4] -= 1f;
                if (sp2[4] <= 0) { sparks.remove(i); continue; }
                fp.setColor((int) sp2[5]);
                fp.setAlpha((int) Math.min(255, sp2[4] * 16));
                c.drawCircle(sp2[0], sp2[1], 3.4f, fp);
            }
        }

        ClockEngine() {
            textPaint.setColor(Color.rgb(240, 230, 200));
            textPaint.setTextAlign(Paint.Align.CENTER);
            subPaint.setColor(Color.rgb(150, 170, 190));
            subPaint.setTextAlign(Paint.Align.CENTER);
            setTouchEventsEnabled(true);
            try {
                tts = new TextToSpeech(getApplicationContext(), status -> {
                    ttsReady = status == TextToSpeech.SUCCESS;
                });
            } catch (Exception ignored) {}
        }

        @Override
        public void onTouchEvent(MotionEvent event) {
            if (event.getAction() == MotionEvent.ACTION_UP && speakR > 0) {
                float x = event.getX(), y = event.getY();
                if (timeSpeakX >= 0 && Math.hypot(x - timeSpeakX, y - timeSpeakY) < speakR * 1.1) {
                    speakTime();
                } else if (weatherSpeakX >= 0 && Math.hypot(x - weatherSpeakX, y - weatherSpeakY) < speakR * 1.1) {
                    speakWeather();
                } else if (dateSpeakX >= 0 && Math.hypot(x - dateSpeakX, y - dateSpeakY) < speakR * 1.1) {
                    speakDate();
                }
            }
            super.onTouchEvent(event);
        }

        private void ttsLang() {
            if (tts == null || !ttsReady) return;
            String lang = getApplicationContext()
                    .getSharedPreferences("wik_wallpaper", android.content.Context.MODE_PRIVATE)
                    .getString("lang", "fr");
            Locale loc = lang.equals("ar") ? new Locale("ar") : lang.equals("en") ? Locale.ENGLISH : Locale.FRENCH;
            tts.setLanguage(loc);
        }

        private boolean isSpeaking() {
            if (EdgeSynth.isPlaying()) return true;
            try { return tts != null && tts.isSpeaking(); } catch (Exception e) { return false; }
        }

        private void stopSpeaking() {
            EdgeSynth.stop();
            try { if (tts != null) tts.stop(); } catch (Exception ignored) {}
        }

        private void speak(String txt) { speak(txt, ""); }
        private String speakingTag = "";
        private void speak(String txt, String tag) {
            if (isSpeaking()) {
                boolean same = tag.equals(speakingTag);
                stopSpeaking();
                speakingTag = "";
                if (same) return;
            } else {
                stopSpeaking();
            }
            speakingTag = tag;
            SharedPreferences prefs = getApplicationContext()
                    .getSharedPreferences("wik_wallpaper", android.content.Context.MODE_PRIVATE);
            boolean useEdge = !"0".equals(prefs.getString("useedge", "1"));
            String lang = prefs.getString("lang", "fr");
            if (useEdge) {
                String voice = prefs.getString("ev_" + lang, "");
                if (voice.isEmpty()) voice = lang.equals("ar") ? "ar-SY-AmanyNeural" : lang.equals("en") ? "en-US-JennyNeural" : "fr-FR-DeniseNeural";
                EdgeSynth.speak(getApplicationContext(), txt, voice, ok -> {
                    if (!ok && tts != null && ttsReady) {
                        ttsLang();
                        tts.speak(txt, TextToSpeech.QUEUE_FLUSH, null, "wik_fb");
                    }
                });
            } else if (tts != null && ttsReady) {
                ttsLang();
                tts.speak(txt, TextToSpeech.QUEUE_FLUSH, null, "wik_sys");
            }
        }

        private static final String[] FRN = {"zéro","une","deux","trois","quatre","cinq","six","sept","huit","neuf","dix","onze","douze","treize","quatorze","quinze","seize","dix-sept","dix-huit","dix-neuf"};
        private static final String[] FRT = {"","","vingt","trente","quarante","cinquante","soixante"};
        private static String frNum(int n) {
            if (n < 20) return FRN[n];
            int t = n / 10, u = n % 10;
            if (t == 7 || t == 9) return (t == 7 ? "soixante" : "quatre-vingt") + "-" + FRN[10 + u];
            String r = FRT[t];
            if (u == 1 && t != 8) r += "-et-une";
            else if (u == 0) { if (t == 8) r += "s"; }
            else r += "-" + FRN[u];
            return r;
        }
        private static String frHeure(int h) { return h == 1 ? "une heure" : h == 0 ? "zéro heure" : frNum(h) + " heures"; }
        private static String frTimeFormal(int h, int m) {
            String r = "Il est " + frHeure(h);
            if (m != 0) r += " " + frNum(m);
            return r;
        }
        private static String frTimeDaily(int h, int m) {
            if (m == 0) {
                if (h == 12) return "Il est midi";
                if (h == 0) return "Il est minuit";
                int h12 = h % 12 == 0 ? 12 : h % 12;
                String r = "Il est " + frHeure(h12);
                if (h == 13) return "Il est une heure de l\u2019après-midi";
                if (h >= 17) return r + " du soir";
                if (h > 12) return r + " de l\u2019après-midi";
                return r + " du matin";
            }
            String suf = h >= 17 ? " du soir" : h >= 13 ? " de l\u2019après-midi" : " du matin";
            if (m <= 30) {
                int h12 = h % 12 == 0 ? 12 : h % 12;
                String r = "Il est " + frHeure(h12);
                if (m == 15) r += " et quart";
                else if (m == 30) r += " et demie";
                else r += " " + frNum(m);
                return r + suf;
            }
            int nx = (h + 1) % 24, nn = nx % 12 == 0 ? 12 : nx % 12;
            int d = 60 - m;
            String part = d == 15 ? "le quart" : frNum(d);
            if (nx == 0) return "Il est minuit moins " + part;
            if (nx == 12) return "Il est midi moins " + part;
            return "Il est " + frHeure(nn) + " moins " + part + suf;
        }
        private static final String[] ARN = {"صفر","واحد","اثنان","ثلاثة","أربعة","خمسة","ستة","سبعة","ثمانية","تسعة","عشرة","أحد عشر","اثنا عشر","ثلاثة عشر","أربعة عشر","خمسة عشر","ستة عشر","سبعة عشر","ثمانية عشر","تسعة عشر"};
        private static final String[] ART = {"","","عشرون","ثلاثون","أربعون","خمسون"};
        private static String arNum(int n) {
            if (n < 20) return ARN[n];
            int t = n / 10, u = n % 10;
            return u != 0 ? ARN[u] + " و" + ART[t] : ART[t];
        }
        private static final String[] ARO = {"","الواحدة","الثانية","الثالثة","الرابعة","الخامسة","السادسة","السابعة","الثامنة","التاسعة","العاشرة","الحادية عشرة","الثانية عشرة"};
        private static final String[] ARNF = {"صفر","واحدة","اثنتان","ثلاث","أربع","خمس","ست","سبع","ثمان","تسع","عشر","إحدى عشرة","اثنتا عشرة","ثلاث عشرة","أربع عشرة","خمس عشرة","ست عشرة","سبع عشرة","ثمان عشرة","تسع عشرة"};
        private static String arMinPh(int m) {
            if (m == 1) return "دقيقة واحدة";
            if (m == 2) return "دقيقتين";
            if (m >= 3 && m <= 10) return arMin(m) + " دقائق";
            return arMin(m) + " دقيقة";
        }
        private static String arMin(int n) {
            if (n < 20) return ARNF[n];
            int t = n / 10, u = n % 10;
            return u != 0 ? ARNF[u] + " و" + ART[t] : ART[t];
        }
        private static String arSfx(int h) { return h < 12 ? "صباحاً" : h < 14 ? "ظهراً" : "مساءً"; }
        private static String arTimeDaily(int h, int m) {
            int h12 = h % 12 == 0 ? 12 : h % 12;
            String sfx = arSfx(h);
            if (m == 0) return "الساعة " + ARO[h12] + " تماماً " + sfx;
            if (m == 15) return "الساعة " + ARO[h12] + " والربع " + sfx;
            if (m == 30) return "الساعة " + ARO[h12] + " والنصف " + sfx;
            if (m > 30) {
                int nh12 = (h + 1) % 24 % 12 == 0 ? 12 : (h + 1) % 24 % 12;
                String sfx2 = arSfx((h + 1) % 24);
                int rm = 60 - m;
                String rmTxt = rm == 1 ? "دقيقة واحدة" : rm == 2 ? "دقيقتين" : arMin(rm) + " دقيقة";
                return "الساعة " + ARO[nh12] + (m == 45 ? " إلا ربعاً" : " إلا " + rmTxt) + " " + sfx2;
            }
            return "الساعة " + ARO[h12] + " و" + arMinPh(m) + " " + sfx;
        }
        private static final String[] ENN = {"zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"};
        private static final String[] ENT = {"","","twenty","thirty","forty","fifty"};
        private static String enNum(int n) {
            if (n < 20) return ENN[n];
            int t = n / 10, u = n % 10;
            return u != 0 ? ENT[t] + "-" + ENN[u] : ENT[t];
        }
        private static String enTimeDaily(int h, int m) {
            int h12 = h % 12 == 0 ? 12 : h % 12;
            int nh12 = (h + 1) % 24 % 12 == 0 ? 12 : (h + 1) % 24 % 12;
            java.util.function.IntFunction<String> w = n -> n < 20 ? ENN[n] : enNum(n);
            java.util.function.IntFunction<String> ampm = x -> x < 12 ? " in the morning" : x < 17 ? " in the afternoon" : " in the evening";
            if (m == 0) return "It's " + w.apply(h12) + " o'clock" + ampm.apply(h);
            if (m == 15) return "It's a quarter past " + w.apply(h12) + ampm.apply(h);
            if (m == 30) return "It's half past " + w.apply(h12) + ampm.apply(h);
            if (m > 30) return "It's " + (m == 45 ? "a quarter" : enNum(60 - m)) + " to " + w.apply(nh12) + ampm.apply((h + 1) % 24);
            return "It's " + w.apply(h12) + " " + enNum(m) + ampm.apply(h);
        }

        private void speakTime() {
            Calendar cal = Calendar.getInstance();
            int hh = cal.get(Calendar.HOUR_OF_DAY), mm = cal.get(Calendar.MINUTE);
            int h12 = hh % 12 == 0 ? 12 : hh % 12;
            String lang = getApplicationContext().getSharedPreferences("wik_wallpaper", android.content.Context.MODE_PRIVATE).getString("lang", "fr");
            String txt;
            if (lang.equals("ar")) {
                String n1 = "الساعة الآن " + ARO[h12] + (mm != 0 ? " و" + arMinPh(mm) : " تماماً") + " " + arSfx(hh);
                String n2 = arTimeDaily(hh, mm);
                boolean differs = mm == 15 || mm == 30 || mm > 30;
                txt = differs && !n1.equals(n2) ? n1 + ". " + n2 : n1;
                if (cal.get(Calendar.MONTH) == 0 && cal.get(Calendar.DAY_OF_MONTH) == 1) txt += " كل عام وأنتم بخير!";
            } else if (lang.equals("en")) {
                String n1 = "It's " + enNum(h12) + (mm != 0 ? " " + (mm < 10 ? "oh " + enNum(mm) : enNum(mm)) : " o'clock") + (hh < 12 ? " AM" : " PM");
                String n2 = enTimeDaily(hh, mm);
                txt = n1 + ". " + n2;
                if (cal.get(Calendar.MONTH) == 0 && cal.get(Calendar.DAY_OF_MONTH) == 1) txt += " Happy New Year!";
            } else {
                String n1 = frTimeFormal(hh, mm), n2 = frTimeDaily(hh, mm);
                txt = n1.equals(n2) ? n1 : n1 + ". " + n2;
                if (cal.get(Calendar.MONTH) == 0 && cal.get(Calendar.DAY_OF_MONTH) == 1) txt += " Bonne année !";
            }
            speak(txt, "time");
        }

        private void speakWeather() {
            SharedPreferences prefs = getApplicationContext()
                    .getSharedPreferences("wik_wallpaper", android.content.Context.MODE_PRIVATE);
            String wtxt = prefs.getString("wspk", "");
            if (wtxt.isEmpty()) {
                wtxt = prefs.getString("weather", "");
                if (wtxt.isEmpty()) return;
                String place = prefs.getString("place", "");
                if (!place.isEmpty()) {
                    String city = place.split(",")[0].trim();
                    wtxt = city + ". " + wtxt;
                }
            }
            speak(wtxt, "weather");
        }

        private void speakDate() {
            Calendar cal = Calendar.getInstance();
            int day = cal.get(Calendar.DAY_OF_MONTH), month = cal.get(Calendar.MONTH), year = cal.get(Calendar.YEAR);
            String lang = getApplicationContext().getSharedPreferences("wik_wallpaper", android.content.Context.MODE_PRIVATE).getString("lang", "fr");
            String[] arM = {"يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"};
            String[] frM = {"janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"};
            String[] enM = {"January","February","March","April","May","June","July","August","September","October","November","December"};
            String[] arD2 = {"الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"};
            String[] frD2 = {"dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"};
            String[] enD2 = {"Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"};
            int dow2 = cal.get(Calendar.DAY_OF_WEEK) - 1;
            String txt;
            if (lang.equals("ar")) txt = "اليوم " + arD2[dow2] + " " + day + " " + arM[month] + " " + year;
            else if (lang.equals("en")) txt = "Today is " + enD2[dow2] + ", " + enM[month] + " " + day + ", " + year;
            else txt = "Nous sommes le " + frD2[dow2] + " " + day + " " + frM[month] + " " + year;
            speak(txt, "date");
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
            if (nyFest()) {
                Calendar nyc = Calendar.getInstance();
                if (nyc.get(Calendar.MONTH) == 0 && nyc.get(Calendar.DAY_OF_MONTH) == 1
                        && nyc.get(Calendar.HOUR_OF_DAY) == 0 && nyc.get(Calendar.MINUTE) == 0) {
                    String key = String.valueOf(nyc.get(Calendar.YEAR));
                    if (!nySpokenKey.equals(key)) {
                        nySpokenKey = key;
                        String lg3 = getApplicationContext().getSharedPreferences("wik_wallpaper", android.content.Context.MODE_PRIVATE).getString("lang", "fr");
                        String wish = lg3.equals("ar") ? "منتصف الليل. كل عام وأنتم بخير " + nyc.get(Calendar.YEAR) + "!"
                                : lg3.equals("en") ? "It's midnight. Happy New Year " + nyc.get(Calendar.YEAR) + "!"
                                : "Il est minuit. Bonne année " + nyc.get(Calendar.YEAR) + " !";
                        speak(wish, "ny");
                    }
                }
            }
            handler.removeCallbacks(drawRunnable);
            if (visible) {
                handler.postDelayed(drawRunnable, nyFest() ? 200 : 1000);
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
            } else if (style == 3) {
                ringC = "#4fc3f7"; faceC = "#194fc3f7"; tickC = "#4fc3f7"; numC = "#e1f5fe";
                hourC = "#ffffff"; minC = "#4fc3f7"; secC = "#ff5252"; dotC = "#4fc3f7";
            } else if (style == 4) {
                ringC = "#69f0ae"; faceC = "#1969f0ae"; tickC = "#69f0ae"; numC = "#e8fff2";
                hourC = "#ffffff"; minC = "#69f0ae"; secC = "#ffd166"; dotC = "#69f0ae";
            } else if (style == 5) {
                ringC = "#ff8a80"; faceC = "#19ff8a80"; tickC = "#ff8a80"; numC = "#ffeceb";
                hourC = "#ffffff"; minC = "#ff8a80"; secC = "#ffd166"; dotC = "#ff8a80";
            } else if (style == 6) {
                ringC = "#ff5e8a"; faceC = "#24ff5e8a"; tickC = "#f2d7e0"; numC = "#ffffff";
                hourC = "#ffffff"; minC = "#ffffff"; secC = "#ffd166"; dotC = "#ff5e8a";
            } else if (style == 7) {
                ringC = "#ef5350"; faceC = "#24ef5350"; tickC = "#f2d7d7"; numC = "#ffffff";
                hourC = "#ffffff"; minC = "#ffffff"; secC = "#ffd166"; dotC = "#ef5350";
            } else if (style == 8) {
                ringC = "#ce93d8"; faceC = "#24ce93d8"; tickC = "#eadcf0"; numC = "#ffffff";
                hourC = "#ffffff"; minC = "#ffffff"; secC = "#ffd166"; dotC = "#ce93d8";
            } else if (style == 9) {
                ringC = "#b693d8"; faceC = "#e018223c"; tickC = "#cdb8e8"; numC = "#ffffff";
                hourC = "#ffffff"; minC = "#f2e4f7"; secC = "#ffd166"; dotC = "#b693d8";
            } else if (style == 10) {
                ringC = "#0a7a3d"; faceC = "#ffffff"; tickC = "#111111"; numC = "#ffffff";
                hourC = "#ffffff"; minC = "#ffffff"; secC = "#c8102e"; dotC = "#c8102e";
            } else if (style == 11) {
                ringC = "#0055A4"; faceC = "#ffffff"; tickC = "#111111"; numC = "#ffffff";
                hourC = "#ffffff"; minC = "#ffffff"; secC = "#EF4135"; dotC = "#EF4135";
            } else if (style == 12) {
                ringC = "#3C3B6E"; faceC = "#ffffff"; tickC = "#111111"; numC = "#ffffff";
                hourC = "#ffffff"; minC = "#ffffff"; secC = "#B22234"; dotC = "#B22234";
            }
            String shape = "circle";
            if (style >= 3 && style <= 5) shape = "square";
            else if (style >= 6 && style <= 9) shape = "heart";
            float inR = shape.equals("circle") ? 1f : shape.equals("heart") ? 0.6f : 0.8f;
            float numRX = 1f;
            float numRY = 1f;
            if (shape.equals("heart")) cy += r * 0.08f;

            // alarm decorations (bells, legs, hammer)
            if (style == 1) {
                p.setStyle(Paint.Style.STROKE);
                p.setStrokeCap(Paint.Cap.ROUND);
                p.setColor(Color.rgb(136, 136, 136));
                p.setStrokeWidth(7);
                c.drawLine(cx - r * 0.55f, cy + r * 0.85f, cx - r * 0.75f, cy + r * 1.25f, p);
                c.drawLine(cx + r * 0.55f, cy + r * 0.85f, cx + r * 0.75f, cy + r * 1.25f, p);
            }

            // face
            Path facePath = shapePath(shape, cx, cy, r);
            p.setStyle(Paint.Style.FILL);
            p.setColor(col(faceC));
            c.drawPath(facePath, p);

            // custom face image
            if (faceBitmap != null) {
                c.save();
                c.clipPath(shapePath(shape, cx, cy, r));
                float sc = Math.max((r * 2f) / faceBitmap.getWidth(), (r * 2f) / faceBitmap.getHeight());
                float dw = faceBitmap.getWidth() * sc, dh = faceBitmap.getHeight() * sc;
                Paint bp = new Paint(Paint.ANTI_ALIAS_FLAG);
                bp.setAlpha(217);
                c.drawBitmap(faceBitmap, null, new android.graphics.RectF(cx - dw / 2, cy - dh / 2, cx + dw / 2, cy + dh / 2), bp);
                c.restore();
            }

            // syrian flag face
            if (style == 10) {
                c.save();
                c.clipPath(shapePath(shape, cx, cy, r));
                float ftop = cy - r, bh = (r * 2f) / 3f;
                Paint fp2 = new Paint(Paint.ANTI_ALIAS_FLAG);
                fp2.setStyle(Paint.Style.FILL);
                fp2.setColor(Color.rgb(10, 122, 61));
                c.drawRect(cx - r, ftop, cx + r, ftop + bh, fp2);
                fp2.setColor(Color.rgb(201, 201, 201));
                c.drawRect(cx - r, ftop + bh, cx + r, ftop + bh * 2, fp2);
                fp2.setColor(Color.rgb(16, 16, 16));
                c.drawRect(cx - r, ftop + bh * 2, cx + r, ftop + bh * 3, fp2);
                fp2.setColor(Color.rgb(200, 16, 46));
                drawStar(c, cx - r * 0.44f, cy, r * 0.19f, fp2);
                drawStar(c, cx, cy, r * 0.19f, fp2);
                drawStar(c, cx + r * 0.44f, cy, r * 0.19f, fp2);
                c.restore();
            }

            // france flag face
            if (style == 11) {
                c.save();
                c.clipPath(shapePath(shape, cx, cy, r));
                float bw = (r * 2f) / 3f;
                Paint fp3 = new Paint(Paint.ANTI_ALIAS_FLAG);
                fp3.setStyle(Paint.Style.FILL);
                fp3.setColor(Color.rgb(0, 85, 164));
                c.drawRect(cx - r, cy - r, cx - r + bw, cy + r, fp3);
                fp3.setColor(Color.rgb(201, 201, 201));
                c.drawRect(cx - r + bw, cy - r, cx - r + bw * 2, cy + r, fp3);
                fp3.setColor(Color.rgb(239, 65, 53));
                c.drawRect(cx - r + bw * 2, cy - r, cx + r, cy + r, fp3);
                c.restore();
            }

            // usa flag face
            if (style == 12) {
                c.save();
                c.clipPath(shapePath(shape, cx, cy, r));
                float sh = (r * 2f) / 7f;
                Paint fp4 = new Paint(Paint.ANTI_ALIAS_FLAG);
                fp4.setStyle(Paint.Style.FILL);
                for (int si = 0; si < 7; si++) {
                    fp4.setColor(si % 2 == 0 ? Color.rgb(178, 34, 52) : Color.rgb(201, 201, 201));
                    c.drawRect(cx - r, cy - r + si * sh, cx + r, cy - r + (si + 1) * sh, fp4);
                }
                float cw = r * 1.0f, chh = sh * 4f;
                fp4.setColor(Color.rgb(60, 59, 110));
                c.drawRect(cx - r, cy - r, cx - r + cw, cy - r + chh, fp4);
                fp4.setColor(Color.WHITE);
                for (int ry = 0; ry < 3; ry++) for (int rx = 0; rx < 4; rx++) {
                    c.drawCircle(cx - r + cw * (0.18f + rx * 0.22f), cy - r + chh * (0.22f + ry * 0.28f), r * 0.028f, fp4);
                }
                c.restore();
            }


            // ring
            p.setStyle(Paint.Style.STROKE);
            p.setColor(col(ringC));
            p.setStrokeWidth(is24 ? r * 0.09f : 6);
            c.drawPath(shapePath(shape, cx, cy, r), p);

            // minute ticks for alarm/wall24
            if (style == 1 || style == 2 || (style >= 10 && style <= 12)) {
                p.setStrokeWidth(style >= 10 ? 2.2f : 1.5f);
                p.setColor(style >= 10 ? Color.WHITE : Color.rgb(68, 68, 68));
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
            num.setTextSize(r * 0.17f * (shape.equals("heart") ? 0.82f : 1f));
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
                if (style >= 10 && style <= 12) {
                    p.setColor(Color.WHITE);
                    p.setStrokeWidth(i % 3 == 0 ? 9 : 6);
                    c.drawLine(cx + (float) (r * 0.80 * inR * numRX * Math.cos(a)), cy + (float) (r * 0.80 * inR * numRY * Math.sin(a)),
                            cx + (float) (r * 0.92 * inR * numRX * Math.cos(a)), cy + (float) (r * 0.92 * inR * numRY * Math.sin(a)), p);
                    p.setColor(Color.rgb(17, 17, 17));
                    p.setStrokeWidth(i % 3 == 0 ? 5 : 2.6f);
                } else {
                    p.setColor(col(tickC));
                    p.setStrokeWidth(i % 3 == 0 ? 6 : 3);
                }
                c.drawLine(cx + (float) (r * 0.80 * inR * numRX * Math.cos(a)), cy + (float) (r * 0.80 * inR * numRY * Math.sin(a)),
                        cx + (float) (r * 0.92 * inR * numRX * Math.cos(a)), cy + (float) (r * 0.92 * inR * numRY * Math.sin(a)), p);
                int n = i == 0 ? 12 : i;
                float nx = cx + (float) (r * 0.68 * inR * numRX * Math.cos(a));
                float ny = cy + (float) (r * 0.68 * inR * numRY * Math.sin(a)) + num.getTextSize() * 0.35f;
                if (faceBitmap != null) {
                    num.setColor(Color.WHITE);
                    num.setShadowLayer(r * 0.03f, 0, 0, Color.BLACK);
                }
                if (style >= 10 && style <= 12) {
                    num.setColor(Color.WHITE);
                    num.clearShadowLayer();
                } else if (faceBitmap != null) {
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
            if (faceBitmap != null || (style >= 10 && style <= 12)) p.setShadowLayer(r * 0.04f, 0, 0, Color.BLACK);
            else p.clearShadowLayer();
            float hx = cx + (float) (r * 0.48 * inR * Math.cos(hAng)), hy = cy + (float) (r * 0.48 * inR * Math.sin(hAng));
            float mx = cx + (float) (r * 0.62 * inR * Math.cos(mAng)), my = cy + (float) (r * 0.62 * inR * Math.sin(mAng));
            if (faceBitmap != null || (style >= 10 && style <= 12)) {
                p.setStrokeWidth(style >= 10 ? r * 0.048f : 8);
                p.setColor(Color.BLACK);
                c.drawLine(cx, cy, hx, hy, p);
                p.setStrokeWidth(style >= 10 ? r * 0.036f : 6);
                c.drawLine(cx, cy, mx, my, p);
                p.setStrokeWidth(style >= 10 ? r * 0.036f : 5);
                p.setColor(Color.rgb(245, 245, 245));
                c.drawLine(cx, cy, hx, hy, p);
                p.setStrokeWidth(style >= 10 && style <= 12 ? r * 0.026f : 3.5f);
                c.drawLine(cx, cy, mx, my, p);
            } else {
                p.setStrokeWidth(6);
                p.setColor(col(hourC));
                c.drawLine(cx, cy, hx, hy, p);
                p.setStrokeWidth(4);
                p.setColor(col(minC));
                c.drawLine(cx, cy, mx, my, p);
            }
            if (style >= 10 && style <= 12) {
                p.setStrokeWidth(r * 0.016f);
                p.setColor(Color.BLACK);
                c.drawLine(cx, cy, cx + (float) (r * 0.78 * inR * Math.cos(sAng)), cy + (float) (r * 0.78 * inR * Math.sin(sAng)), p);
                p.setStrokeWidth(r * 0.009f);
                p.setColor(Color.rgb(245, 184, 0));
                c.drawLine(cx, cy, cx + (float) (r * 0.78 * inR * Math.cos(sAng)), cy + (float) (r * 0.78 * inR * Math.sin(sAng)), p);
            } else {
                p.setStrokeWidth(2);
                p.setColor(col(secC));
                c.drawLine(cx, cy, cx + (float) (r * 0.78 * inR * Math.cos(sAng)), cy + (float) (r * 0.78 * inR * Math.sin(sAng)), p);
            }
            p.clearShadowLayer();
            p.setStyle(Paint.Style.FILL);
            if (style >= 10 && style <= 12) {
                p.setShadowLayer(6, 0, 2, Color.argb(140, 0, 0, 0));
                p.setColor(Color.rgb(26, 26, 26));
                c.drawCircle(cx, cy, r * 0.052f, p);
                p.clearShadowLayer();
                p.setColor(Color.rgb(255, 209, 102));
                c.drawCircle(cx, cy, r * 0.042f, p);
                p.setColor(Color.rgb(255, 243, 196));
                c.drawCircle(cx - r * 0.012f, cy - r * 0.012f, r * 0.016f, p);
            } else {
                p.setColor(col(dotC));
                c.drawCircle(cx, cy, r * 0.032f, p);
            }

            textPaint.setTextSize(r * 0.28f);
            String dig = String.format("%02d:%02d:%02d", hh, mm, ss);
            float digY = cy + r * 1.52f - r * 0.12f;
            {
                // digital clock as a prominent gold button, matching the date pill
                float dw = textPaint.measureText(dig) + r * 0.30f;
                float dh = r * 0.52f;
                float dcY = digY - r * 0.10f;
                android.graphics.RectF drf = new android.graphics.RectF(cx - dw / 2f, dcY - dh / 2f, cx + dw / 2f, dcY + dh / 2f);
                Paint df = new Paint(Paint.ANTI_ALIAS_FLAG);
                df.setStyle(Paint.Style.FILL);
                df.setColor(Color.argb(72, 255, 209, 102));
                c.drawRoundRect(drf, dh / 2f, dh / 2f, df);
                Paint ds = new Paint(Paint.ANTI_ALIAS_FLAG);
                ds.setStyle(Paint.Style.STROKE);
                ds.setStrokeWidth(3.5f);
                ds.setColor(Color.rgb(255, 209, 102));
                c.drawRoundRect(drf, dh / 2f, dh / 2f, ds);
            }
            c.drawText(dig, cx, digY, textPaint);

            // syrian flag icon next to time (touch to speak)
            speakR = r * 0.16f;
            float digW = textPaint.measureText(dig);
            timeSpeakX = cx + digW / 2f + r * 0.34f;
            timeSpeakY = digY;
            drawLangFlag(c, timeSpeakX, timeSpeakY - r * 0.06f, r * 0.105f);



            subPaint.setTextSize(r * 0.12f);
            float py = cy - r * 1.32f;
            if (!place.isEmpty()) {
                float pw = subPaint.measureText(place);
                cardBehind(c, cx, py - r * 0.045f, pw + r * 0.22f, r * 0.20f);
                c.drawText(place, cx, py, subPaint);
            }
            weatherSpeakX = -1;
            if (!weatherTxt.isEmpty()) {
                Paint wp = new Paint(Paint.ANTI_ALIAS_FLAG);
                wp.setColor(Color.rgb(255, 209, 102));
                wp.setTextAlign(Paint.Align.CENTER);
                wp.setTextSize(r * 0.15f);
                wp.setTypeface(Typeface.DEFAULT_BOLD);
                float wy = py + r * 0.24f;
                float iconSz = r * 0.20f;
                float txtW = wp.measureText(weatherTxt);
                float flagW = r * 0.12f * 1.6f;
                float gap = r * 0.08f;
                float iconW = wiconBmp != null ? iconSz + gap : 0;
                float total = iconW + txtW + gap + flagW;
                float xcur = cx - total / 2f;
                cardBehind(c, cx, wy - r * 0.06f, total + r * 0.24f, r * 0.30f);
                if (wiconBmp != null) {
                    c.drawBitmap(wiconBmp, null,
                            new android.graphics.RectF(xcur, wy - iconSz * 0.85f, xcur + iconSz, wy + iconSz * 0.15f), wp);
                    xcur += iconW;
                }
                Paint wpl = new Paint(wp);
                wpl.setTextAlign(Paint.Align.LEFT);
                c.drawText(weatherTxt, xcur, wy, wpl);
                weatherSpeakX = xcur + txtW + gap + flagW / 2f;
                weatherSpeakY = wy - r * 0.02f;
                drawLangFlag(c, weatherSpeakX, weatherSpeakY - r * 0.05f, r * 0.12f);
            }
            String[] arD = {"الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"};
            String[] frD = {"dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"};
            String[] enD = {"Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"};
            String[] arM2 = {"يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"};
            String[] frM2 = {"janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"};
            String[] enM2 = {"January","February","March","April","May","June","July","August","September","October","November","December"};
            int dow = cal.get(Calendar.DAY_OF_WEEK) - 1;
            int mon = cal.get(Calendar.MONTH);
            int dom = cal.get(Calendar.DAY_OF_MONTH);
            int yr = cal.get(Calendar.YEAR);
            String lang2 = getApplicationContext().getSharedPreferences("wik_wallpaper", android.content.Context.MODE_PRIVATE).getString("lang", "fr");
            String dateLine;
            if (lang2.equals("ar")) dateLine = arD[dow] + " " + dom + " " + arM2[mon] + " " + yr + " • WiK";
            else if (lang2.equals("en")) dateLine = enD[dow] + ", " + enM2[mon] + " " + dom + ", " + yr + " • WiK";
            else dateLine = frD[dow] + " " + dom + " " + frM2[mon] + " " + yr + " • WiK";
            float dateY = cy + r * 1.52f + r * 0.31f;
            {
                // prominent gold "today" button with the full date — touch speaks the date
                Paint dp = new Paint(Paint.ANTI_ALIAS_FLAG);
                dp.setTextAlign(Paint.Align.CENTER);
                dp.setTextSize(r * 0.145f);
                dp.setTypeface(Typeface.DEFAULT_BOLD);
                String btnTxt = "📅 " + dateLine.replace(" • WiK", "");
                float bw2 = dp.measureText(btnTxt) + r * 0.28f;
                float bh2 = r * 0.34f;
                float bcY = dateY - r * 0.055f;
                android.graphics.RectF brf = new android.graphics.RectF(cx - bw2 / 2f, bcY - bh2 / 2f, cx + bw2 / 2f, bcY + bh2 / 2f);
                Paint bf = new Paint(Paint.ANTI_ALIAS_FLAG);
                bf.setStyle(Paint.Style.FILL);
                bf.setColor(Color.argb(72, 255, 209, 102));
                c.drawRoundRect(brf, bh2 / 2f, bh2 / 2f, bf);
                Paint bs = new Paint(Paint.ANTI_ALIAS_FLAG);
                bs.setStyle(Paint.Style.STROKE);
                bs.setStrokeWidth(3.5f);
                bs.setColor(Color.rgb(255, 209, 102));
                c.drawRoundRect(brf, bh2 / 2f, bh2 / 2f, bs);
                dp.setColor(Color.rgb(255, 224, 150));
                c.drawText(btnTxt, cx, bcY + dp.getTextSize() * 0.36f, dp);
            }
            if (mon == 11 && dom == 31) {
                long msLeft = 0;
                try {
                    Calendar end = (Calendar) cal.clone();
                    end.set(Calendar.HOUR_OF_DAY, 23); end.set(Calendar.MINUTE, 59); end.set(Calendar.SECOND, 59);
                    msLeft = Math.max(0, end.getTimeInMillis() - cal.getTimeInMillis());
                } catch (Exception ignored) {}
                long sec = msLeft / 1000;
                long hhL = sec / 3600, mmL = (sec % 3600) / 60, ssL = sec % 60;
                int nyr = yr + 1;
                String cd;
                if (lang2.equals("ar")) cd = (hhL > 0 ? hhL + " ساعة و" : "") + mmL + " دقيقة و" + ssL + " ثانية حتى " + nyr + " 🎆";
                else if (lang2.equals("en")) cd = hhL + " hours " + mmL + " minutes " + ssL + " seconds until " + nyr + " 🎆";
                else cd = hhL + " heures " + mmL + " minutes " + ssL + " secondes jusqu'en " + nyr + " 🎆";
                Paint cdP = new Paint(Paint.ANTI_ALIAS_FLAG);
                cdP.setTextSize(r * 0.115f);
                cdP.setTextAlign(Paint.Align.CENTER);
                cdP.setTypeface(Typeface.DEFAULT_BOLD);
                float maxW = w * 0.88f;
                float tw = cdP.measureText(cd);
                if (tw > maxW) cdP.setTextSize(cdP.getTextSize() * maxW / tw);
                // gold pill card just above the city card
                float cbw = cdP.measureText(cd) + r * 0.30f;
                float cbh = r * 0.30f;
                float cbcY = py - r * 0.34f;
                android.graphics.RectF cbr = new android.graphics.RectF(cx - cbw / 2f, cbcY - cbh / 2f, cx + cbw / 2f, cbcY + cbh / 2f);
                Paint cbf = new Paint(Paint.ANTI_ALIAS_FLAG);
                cbf.setStyle(Paint.Style.FILL);
                cbf.setColor(Color.argb(72, 255, 209, 102));
                c.drawRoundRect(cbr, cbh / 2f, cbh / 2f, cbf);
                Paint cbs = new Paint(Paint.ANTI_ALIAS_FLAG);
                cbs.setStyle(Paint.Style.STROKE);
                cbs.setStrokeWidth(3.5f);
                cbs.setColor(Color.rgb(255, 209, 102));
                c.drawRoundRect(cbr, cbh / 2f, cbh / 2f, cbs);
                cdP.setColor(Color.rgb(255, 224, 150));
                c.drawText(cd, cx, cbcY + cdP.getTextSize() * 0.36f, cdP);
            }
            float dateW = subPaint.measureText(dateLine);
            dateSpeakX = cx + dateW / 2f + r * 0.32f;
            dateSpeakY = dateY - r * 0.02f;
            drawLangFlag(c, dateSpeakX, dateSpeakY - r * 0.05f, r * 0.10f);
            drawNextEvent(c, cx, h * 0.045f, r, cal, lang2);
            if (nyFest()) drawNyFx(c, w, h);
        }

        private Bitmap apptIconBmp;
        private Bitmap apptIcon() {
            if (apptIconBmp == null) {
                try { apptIconBmp = BitmapFactory.decodeResource(getResources(), R.drawable.appt_cal); } catch (Exception ignored) {}
            }
            return apptIconBmp;
        }

        private void cardBehind(Canvas c, float cx, float centerY, float width, float height) {
            android.graphics.RectF rf = new android.graphics.RectF(cx - width / 2f, centerY - height / 2f, cx + width / 2f, centerY + height / 2f);
            Paint fp = new Paint(Paint.ANTI_ALIAS_FLAG);
            fp.setColor(Color.argb(96, 16, 30, 54));
            fp.setStyle(Paint.Style.FILL);
            c.drawRoundRect(rf, height * 0.42f, height * 0.42f, fp);
            Paint sp = new Paint(Paint.ANTI_ALIAS_FLAG);
            sp.setColor(Color.argb(70, 255, 255, 255));
            sp.setStyle(Paint.Style.STROKE);
            sp.setStrokeWidth(1.8f);
            c.drawRoundRect(rf, height * 0.42f, height * 0.42f, sp);
        }

        private void drawNextEvent(Canvas c, float cx, float topY, float r, Calendar cal, String lang) {
            try {
                android.content.SharedPreferences sp2 = getApplicationContext().getSharedPreferences("wik_wallpaper", android.content.Context.MODE_PRIVATE);
                long nowMs = cal.getTimeInMillis();
                java.util.ArrayList<long[]> times = new java.util.ArrayList<>();
                java.util.ArrayList<String> labels = new java.util.ArrayList<>();
                org.json.JSONArray arr = new org.json.JSONArray(sp2.getString("appts", "[]"));
                for (int i = 0; i < arr.length(); i++) {
                    org.json.JSONObject a = arr.getJSONObject(i);
                    try {
                        String[] dp = a.getString("date").split("-");
                        String[] tp = a.getString("time").split(":");
                        Calendar at = Calendar.getInstance();
                        at.set(Integer.parseInt(dp[0]), Integer.parseInt(dp[1]) - 1, Integer.parseInt(dp[2]),
                                Integer.parseInt(tp[0]), Integer.parseInt(tp[1]), 0);
                        long t = at.getTimeInMillis();
                        if (t > nowMs) {
                            String lb = a.optString("label", "");
                            times.add(new long[]{t});
                            labels.add((lb.isEmpty() ? "" : lb + "  ") + a.getString("date").substring(5).replace('-', '/') + " " + a.getString("time"));
                        }
                    } catch (Exception ignored) {}
                }
                // sort by time ascending
                java.util.ArrayList<Integer> order = new java.util.ArrayList<>();
                for (int i = 0; i < times.size(); i++) order.add(i);
                java.util.Collections.sort(order, (x, y) -> Long.compare(times.get(x)[0], times.get(y)[0]));
                int count = Math.min(3, order.size());
                if (count == 0) return;

                int[][] cardCols = {
                        {Color.rgb(123, 224, 255), Color.argb(38, 123, 224, 255)},
                        {Color.rgb(182, 147, 216), Color.argb(38, 182, 147, 216)},
                        {Color.rgb(126, 224, 160), Color.argb(38, 126, 224, 160)},
                };
                Paint txt = new Paint(Paint.ANTI_ALIAS_FLAG);
                txt.setTextSize(r * 0.115f);
                txt.setTextAlign(Paint.Align.CENTER);
                txt.setFakeBoldText(true);
                float rowH = r * 0.30f;
                float gap = r * 0.075f;
                float y = topY;
                for (int k = 0; k < count; k++) {
                    int idx = order.get(k);
                    long t = times.get(idx)[0];
                    long mins = Math.max(0, (t - nowMs) / 60000);
                    long days = mins / 1440, hours = (mins % 1440) / 60, mm = mins % 60;
                    String rem;
                    if (lang.equals("ar")) {
                        if (days > 0) rem = "بعد " + days + (days == 1 ? " يوم" : " أيام") + (hours > 0 ? " و" + hours + " سا" : "");
                        else if (hours > 0) rem = "بعد " + hours + " سا" + (mm > 0 ? " و" + mm + " د" : "");
                        else rem = "بعد " + Math.max(1, mm) + " د";
                    } else if (lang.equals("en")) {
                        if (days > 0) rem = "in " + days + "d" + (hours > 0 ? " " + hours + "h" : "");
                        else if (hours > 0) rem = "in " + hours + "h" + (mm > 0 ? " " + mm + "min" : "");
                        else rem = "in " + Math.max(1, mm) + " min";
                    } else {
                        if (days > 0) rem = "dans " + days + "j" + (hours > 0 ? " " + hours + "h" : "");
                        else if (hours > 0) rem = "dans " + hours + "h" + (mm > 0 ? " " + mm + "min" : "");
                        else rem = "dans " + Math.max(1, mm) + " min";
                    }
                    String line = labels.get(idx) + "  •  " + rem;
                    int edge = cardCols[k % 3][0];
                    int fill = cardCols[k % 3][1];
                    float tw = txt.measureText(line);
                    float padX = r * 0.22f;
                    float iconSz = rowH * 0.64f;
                    float iconGap = r * 0.09f;
                    float cardW = tw + iconSz + iconGap + padX * 2;
                    float left = cx - cardW / 2f, right = cx + cardW / 2f;
                    float top = y, bottom = y + rowH;
                    Paint fillP = new Paint(Paint.ANTI_ALIAS_FLAG);
                    fillP.setColor(fill);
                    fillP.setStyle(Paint.Style.FILL);
                    android.graphics.RectF rf = new android.graphics.RectF(left, top, right, bottom);
                    c.drawRoundRect(rf, r * 0.14f, r * 0.14f, fillP);
                    Paint edgeP = new Paint(Paint.ANTI_ALIAS_FLAG);
                    edgeP.setColor(edge);
                    edgeP.setStyle(Paint.Style.STROKE);
                    edgeP.setStrokeWidth(2.4f);
                    c.drawRoundRect(rf, r * 0.14f, r * 0.14f, edgeP);
                    txt.setColor(edge);
                    Bitmap aic = apptIcon();
                    boolean rtl = lang.equals("ar");
                    float iconX = rtl ? right - padX - iconSz : left + padX;
                    if (aic != null) {
                        Paint bp = new Paint(Paint.ANTI_ALIAS_FLAG | Paint.FILTER_BITMAP_FLAG);
                        float iy = top + (rowH - iconSz) / 2f;
                        c.drawBitmap(aic, null, new android.graphics.RectF(iconX, iy, iconX + iconSz, iy + iconSz), bp);
                    }
                    float shift = (iconSz + iconGap) / 2f;
                    c.drawText(line, cx + (rtl ? -shift : shift), top + rowH * 0.66f, txt);
                    y = bottom + gap;
                }
            } catch (Exception ignored) {}
        }

        private void drawLangFlag(Canvas c, float centerX, float centerY, float h) {
            c.save();
            Path hp = heartClipPath(centerX, centerY, h * 1.35f);
            c.clipPath(hp);
            drawLangFlagBody(c, centerX, centerY, h);
            c.restore();
            Paint stroke = new Paint(Paint.ANTI_ALIAS_FLAG);
            stroke.setStyle(Paint.Style.STROKE);
            stroke.setStrokeWidth(2f);
            stroke.setColor(Color.argb(160, 255, 255, 255));
            c.drawPath(hp, stroke);
        }

        private Path heartClipPath(float cx, float cy, float t) {
            Path path = new Path();
            path.moveTo(cx, cy + t * 0.72f);
            path.cubicTo(cx - t * 1.3f, cy - t * 0.1f, cx - t * 0.6f, cy - t * 1.0f, cx, cy - t * 0.34f);
            path.cubicTo(cx + t * 0.6f, cy - t * 1.0f, cx + t * 1.3f, cy - t * 0.1f, cx, cy + t * 0.72f);
            path.close();
            return path;
        }

        private void drawLangFlagBody(Canvas c, float centerX, float centerY, float h) {
            String lg = getApplicationContext().getSharedPreferences("wik_wallpaper", android.content.Context.MODE_PRIVATE).getString("lang", "fr");
            if ("ar".equals(lg)) { drawSyrianFlag(c, centerX, centerY, h); return; }
            float w = h * 1.6f;
            float left = centerX - w / 2f, top = centerY - h / 2f;
            Paint fp = new Paint(Paint.ANTI_ALIAS_FLAG);
            fp.setStyle(Paint.Style.FILL);
            if ("fr".equals(lg)) {
                float sw = w / 3f;
                fp.setColor(Color.rgb(0, 85, 164));
                c.drawRect(left, top, left + sw, top + h, fp);
                fp.setColor(Color.WHITE);
                c.drawRect(left + sw, top, left + sw * 2, top + h, fp);
                fp.setColor(Color.rgb(239, 65, 53));
                c.drawRect(left + sw * 2, top, left + w, top + h, fp);
            } else {
                float stripe = h / 7f;
                for (int i = 0; i < 7; i++) {
                    fp.setColor(i % 2 == 0 ? Color.rgb(178, 34, 52) : Color.WHITE);
                    c.drawRect(left, top + stripe * i, left + w, top + stripe * (i + 1), fp);
                }
                fp.setColor(Color.rgb(60, 59, 110));
                float cantonW = w * 0.42f, cantonH = stripe * 4;
                c.drawRect(left, top, left + cantonW, top + cantonH, fp);
                fp.setColor(Color.WHITE);
                float starR = stripe * 0.22f;
                for (int row = 0; row < 3; row++) {
                    for (int col = 0; col < 3; col++) {
                        starPath(fp, c, left + cantonW * (0.2f + col * 0.3f), top + cantonH * (0.2f + row * 0.3f), starR);
                    }
                }
            }
        }

        private void drawSyrianFlag(Canvas c, float centerX, float centerY, float h) {
            float w = h * 1.6f;
            float left = centerX - w / 2f, top = centerY - h / 2f;
            float stripe = h / 3f;
            Paint fp = new Paint(Paint.ANTI_ALIAS_FLAG);
            fp.setStyle(Paint.Style.FILL);
            fp.setColor(Color.rgb(0, 122, 61));
            c.drawRect(left, top, left + w, top + stripe, fp);
            fp.setColor(Color.WHITE);
            c.drawRect(left, top + stripe, left + w, top + stripe * 2, fp);
            fp.setColor(Color.BLACK);
            c.drawRect(left, top + stripe * 2, left + w, top + h, fp);
            fp.setColor(Color.rgb(206, 17, 38));
            float starR = stripe * 0.28f;
            float midY = top + stripe * 1.5f;
            for (int i = 0; i < 3; i++) {
                float sx = left + w * (0.25f + i * 0.25f);
                starPath(fp, c, sx, midY, starR);
            }
            Paint stroke = new Paint(Paint.ANTI_ALIAS_FLAG);
            stroke.setStyle(Paint.Style.STROKE);
            stroke.setStrokeWidth(1.5f);
            stroke.setColor(Color.argb(120, 255, 255, 255));
            c.drawRect(left, top, left + w, top + h, stroke);
        }

        private void starPath(Paint fp, Canvas c, float cx, float cy, float r) {
            Path sp = new Path();
            for (int i = 0; i < 5; i++) {
                double ang = -Math.PI / 2 + i * 2 * Math.PI / 5;
                float x1 = (float) (cx + r * Math.cos(ang));
                float y1 = (float) (cy + r * Math.sin(ang));
                double ang2 = ang + Math.PI / 5;
                float x2 = (float) (cx + r * 0.42f * Math.cos(ang2));
                float y2 = (float) (cy + r * 0.42f * Math.sin(ang2));
                if (i == 0) sp.moveTo(x1, y1); else sp.lineTo(x1, y1);
                sp.lineTo(x2, y2);
            }
            sp.close();
            c.drawPath(sp, fp);
        }

        private void drawStar(Canvas c, float sx, float sy, float rr, Paint fp) {
            Path sp = new Path();
            for (int k = 0; k < 10; k++) {
                double ang = -Math.PI / 2 + k * Math.PI / 5;
                float rad = k % 2 == 0 ? rr : rr * 0.42f;
                float px = sx + (float) (Math.cos(ang) * rad), py = sy + (float) (Math.sin(ang) * rad);
                if (k == 0) sp.moveTo(px, py); else sp.lineTo(px, py);
            }
            sp.close();
            c.drawPath(sp, fp);
        }

        private Path shapePath(String shape, float cx, float cy, float r) {
            Path path = new Path();
            if (shape.equals("square")) {
                float x = cx - r * 0.92f, y = cy - r * 0.92f, w = r * 1.84f, rr = r * 0.12f;
                android.graphics.RectF rect = new android.graphics.RectF(x, y, x + w, y + w);
                path.addRoundRect(rect, rr, rr, Path.Direction.CW);
            } else if (shape.equals("heart")) {
                float t = r * 1.28f;
                path.moveTo(cx, cy + t * 0.75f);
                path.cubicTo(cx - t * 1.35f, cy - t * 0.1f, cx - t * 0.62f, cy - t * 1.05f, cx, cy - t * 0.35f);
                path.cubicTo(cx + t * 0.62f, cy - t * 1.05f, cx + t * 1.35f, cy - t * 0.1f, cx, cy + t * 0.75f);
                path.close();
            } else {
                path.addCircle(cx, cy, r, Path.Direction.CW);
            }
            return path;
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
