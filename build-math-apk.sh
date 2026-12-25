#!/usr/bin/env bash
set -e

export ANDROID_HOME=${ANDROID_HOME:-/home/ubuntu/android-sdk}
export PATH="$PATH:$ANDROID_HOME/cmdline-tools/latest/bin:$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator"

ROOT=$(pwd)

rm -rf www
mkdir -p www/data

cp data/capdata.js www/data/
cp cap.html www/index.html
cp cap.html www/cap.html

cp edge-tts.js www/
cp calc.js www/
cp time.js www/
cp prop.js capx.js month1.js month2.js month3.js month4.js month5.js month6.js production.js ravoux.js grafce.js jq100.js jq200.js recy23.js exam4.js recytp.js recypal.js lesson39.js lesson16.js pharma.js lotquiz.js prodextra.js www/
cp -r img www/
cp -r vid www/
cp fonctions-graph.png www/
# bump versionCode/versionName every build so Android always treats it as a real upgrade
python3 bump_version.py

# cache-bust: stamp script tags with build timestamp so WebView never serves stale JS
V=$(date +%s)
sed -i "s/capdata.js?v=[0-9]*/capdata.js?v=$V/; s/prop.js?v=[0-9]*/prop.js?v=$V/; s/capx.js?v=[0-9]*/capx.js?v=$V/; s/month1.js?v=[0-9]*/month1.js?v=$V/; s/month2.js?v=[0-9]*/month2.js?v=$V/; s/month3.js?v=[0-9]*/month3.js?v=$V/; s/month4.js?v=[0-9]*/month4.js?v=$V/; s/month5.js?v=[0-9]*/month5.js?v=$V/; s/month6.js?v=[0-9]*/month6.js?v=$V/; s/production.js?v=[0-9]*/production.js?v=$V/; s/ravoux.js?v=[0-9]*/ravoux.js?v=$V/; s/grafce.js?v=[0-9]*/grafce.js?v=$V/; s/jq100.js?v=[0-9]*/jq100.js?v=$V/; s/jq200.js?v=[0-9]*/jq200.js?v=$V/; s/recy23.js?v=[0-9]*/recy23.js?v=$V/; s/exam4.js?v=[0-9]*/exam4.js?v=$V/; s/recytp.js?v=[0-9]*/recytp.js?v=$V/; s/recypal.js?v=[0-9]*/recypal.js?v=$V/; s/lesson39.js?v=[0-9]*/lesson39.js?v=$V/; s/lesson16.js?v=[0-9]*/lesson16.js?v=$V/; s/pharma.js?v=[0-9]*/pharma.js?v=$V/; s/lotquiz.js?v=[0-9]*/lotquiz.js?v=$V/; s/prodextra.js?v=[0-9]*/prodextra.js?v=$V/" www/index.html www/cap.html

cp manifest-cap.json www/manifest-cap.json
cp icon-math-192.png icon-math-512.png www/

# Optional: use Aliyun mirrors to avoid Maven Central rate-limiting in some regions
GRADLE_INIT=""
if [ "$USE_ALIYUN" = "1" ] && [ -f "$ROOT/init.gradle" ]; then
  echo "Using Aliyun Maven mirrors via init.gradle..."
  GRADLE_INIT="--init-script ../init.gradle"
fi

# Swap Capacitor config for the games package and restore after build
cp "$ROOT/capacitor.config.json" "$ROOT/capacitor.config.json.bak"
cp "$ROOT/capacitor-math.config.json" "$ROOT/capacitor.config.json"
restore_config() {
  cd "$ROOT"
  cp capacitor.config.json.bak capacitor.config.json
  rm -f capacitor.config.json.bak
}
trap 'restore_config' EXIT

# The android/ tree is shared by all apps in this repo and holds git-tracked
# native sources (tokwik plugins). Never delete it; the gradle wrapper is
# committed so a fresh clone always has gradlew.
if [ ! -d android ]; then
  npx cap add android
fi

# Move the tokwik native sources aside for this build: they belong to the
# tokwik app only and do not compile against the jeux package. Restored on exit.
TOKWIK_DIR="$ROOT/android/app/src/main/java/com/syrian020/tokwik"
TOKWIK_BAK="$ROOT/.tokwik-build-backup"
restore_tokwik() {
  if [ -d "$TOKWIK_BAK" ]; then
    rm -rf "$TOKWIK_DIR"
    mkdir -p "$(dirname "$TOKWIK_DIR")"
    mv "$TOKWIK_BAK" "$TOKWIK_DIR"
  fi
}
if [ -d "$TOKWIK_DIR" ]; then
  rm -rf "$TOKWIK_BAK"
  mv "$TOKWIK_DIR" "$TOKWIK_BAK"
fi
# Back up the shared android files we modify so the tree is restored for the
# other apps' builds (they do not all force their own identity).
PROJ_BAK="$ROOT/.android-proj-backup"
rm -rf "$PROJ_BAK"; mkdir -p "$PROJ_BAK"
cp android/app/build.gradle "$PROJ_BAK/build.gradle" 2>/dev/null || true
cp android/app/src/main/AndroidManifest.xml "$PROJ_BAK/AndroidManifest.xml" 2>/dev/null || true
cp android/app/src/main/res/values/strings.xml "$PROJ_BAK/strings.xml" 2>/dev/null || true
# cap sync rewrites assets/ with this app's web content; back it up too so the
# shared tree is bit-for-bit what it was before (a direct gradle rebuild of
# another app then reproduces that app, not a hybrid).
if [ -d android/app/src/main/assets ]; then
  cp -r android/app/src/main/assets "$PROJ_BAK/assets"
  touch "$PROJ_BAK/had-assets"
fi
restore_proj() {
  [ -f "$PROJ_BAK/build.gradle" ] && cp "$PROJ_BAK/build.gradle" android/app/build.gradle
  [ -f "$PROJ_BAK/AndroidManifest.xml" ] && cp "$PROJ_BAK/AndroidManifest.xml" android/app/src/main/AndroidManifest.xml
  [ -f "$PROJ_BAK/strings.xml" ] && cp "$PROJ_BAK/strings.xml" android/app/src/main/res/values/strings.xml
  rm -rf android/app/src/main/assets
  if [ -f "$PROJ_BAK/had-assets" ]; then
    cp -r "$PROJ_BAK/assets" android/app/src/main/assets
  fi
  rm -rf "$PROJ_BAK"
}
trap 'restore_config; restore_tokwik; restore_proj' EXIT

npx cap sync android

# Strip tokwik component declarations from the manifest: their java sources are
# moved aside for this build, and a declared-but-missing BootReceiver crashes the
# app process when the device reboots.
python3 - <<'PYEOF'
import re
p = "android/app/src/main/AndroidManifest.xml"
src = open(p, encoding="utf-8").read()
names = r"(AlarmActivity|AlarmReceiver|BootReceiver|AlarmRingService|HourlySpeakService|ClockWallpaperService|WallpaperService)"
# drop self-closing or paired tags whose body/name references a tokwik component
def strip_tag(m):
    return "" if re.search(names, m.group(0)) else m.group(0)
src = re.sub(r"<(activity|receiver|service)\b[^>]*/>", strip_tag, src)
src = re.sub(r"<(activity|receiver|service)\b[^>]*>.*?</\1>", strip_tag, src, flags=re.S)
open(p, "w", encoding="utf-8").write(src)
print("manifest stripped of tokwik components")
PYEOF

# Force app identity (cap sync does not rewrite these)
sed -i 's/namespace "com[^"]*"/namespace "com.syrian020.math"/; s/applicationId "com[^"]*"/applicationId "com.syrian020.math"/' android/app/build.gradle

STRINGS="$ROOT/android/app/src/main/res/values/strings.xml"
if [ -f "$STRINGS" ]; then
  sed -i 's|<string name="app_name">.*</string>|<string name="app_name">Math</string>|' "$STRINGS"
  sed -i 's|<string name="title_activity_main">.*</string>|<string name="title_activity_main">Math</string>|' "$STRINGS"
fi

# Write the CAP MainActivity with the Edge-TTS user-agent trick
mkdir -p android/app/src/main/java/com/syrian020/math
cat > android/app/src/main/java/com/syrian020/math/MainActivity.java <<'JAVAEOF'
package com.syrian020.math;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
  @Override
  public void onCreate(Bundle savedInstanceState) {
    super.onCreate(savedInstanceState);
    try {
      android.webkit.WebSettings s = getBridge().getWebView().getSettings();
      String ua = s.getUserAgentString();
      if (!ua.contains("Edg/")) s.setUserAgentString(ua + " Edg/143.0.3650.75");
    } catch (Exception ignored) {}
  }
}
JAVAEOF

ICON_SRC="$ROOT/icon-math-512.png"
MIPMAP="$ROOT/android/app/src/main/res"
if [ -f "$ICON_SRC" ] && command -v convert >/dev/null 2>&1; then
  mkdir -p "$MIPMAP/mipmap-mdpi" "$MIPMAP/mipmap-hdpi" "$MIPMAP/mipmap-xhdpi" "$MIPMAP/mipmap-xxhdpi" "$MIPMAP/mipmap-xxxhdpi"
  convert "$ICON_SRC" -resize 48x48   "$MIPMAP/mipmap-mdpi/ic_launcher.png"
  convert "$ICON_SRC" -resize 108x108 "$MIPMAP/mipmap-mdpi/ic_launcher_foreground.png"
  convert "$ICON_SRC" -resize 48x48   "$MIPMAP/mipmap-mdpi/ic_launcher_round.png"
  convert "$ICON_SRC" -resize 72x72   "$MIPMAP/mipmap-hdpi/ic_launcher.png"
  convert "$ICON_SRC" -resize 162x162 "$MIPMAP/mipmap-hdpi/ic_launcher_foreground.png"
  convert "$ICON_SRC" -resize 72x72   "$MIPMAP/mipmap-hdpi/ic_launcher_round.png"
  convert "$ICON_SRC" -resize 96x96   "$MIPMAP/mipmap-xhdpi/ic_launcher.png"
  convert "$ICON_SRC" -resize 216x216 "$MIPMAP/mipmap-xhdpi/ic_launcher_foreground.png"
  convert "$ICON_SRC" -resize 96x96   "$MIPMAP/mipmap-xhdpi/ic_launcher_round.png"
  convert "$ICON_SRC" -resize 144x144 "$MIPMAP/mipmap-xxhdpi/ic_launcher.png"
  convert "$ICON_SRC" -resize 324x324 "$MIPMAP/mipmap-xxhdpi/ic_launcher_foreground.png"
  convert "$ICON_SRC" -resize 144x144 "$MIPMAP/mipmap-xxhdpi/ic_launcher_round.png"
  convert "$ICON_SRC" -resize 192x192 "$MIPMAP/mipmap-xxxhdpi/ic_launcher.png"
  convert "$ICON_SRC" -resize 432x432 "$MIPMAP/mipmap-xxxhdpi/ic_launcher_foreground.png"
  convert "$ICON_SRC" -resize 192x192 "$MIPMAP/mipmap-xxxhdpi/ic_launcher_round.png"
fi

cd android
./gradlew $GRADLE_INIT assembleDebug

echo "CAP APK ready at: android/app/build/outputs/apk/debug/app-debug.apk"
