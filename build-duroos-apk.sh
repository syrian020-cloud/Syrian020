#!/usr/bin/env bash
set -e
export ANDROID_HOME=${ANDROID_HOME:-/home/ubuntu/android-sdk}
export PATH="$PATH:$ANDROID_HOME/cmdline-tools/latest/bin:$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator"
ROOT=$(pwd)
GRADLE_INIT=""
if [ "$USE_ALIYUN" = "1" ] && [ -f "$ROOT/init.gradle" ]; then
  echo "Using Aliyun Maven mirrors via init.gradle..."
  GRADLE_INIT="--init-script ../init.gradle"
fi
rm -rf www
mkdir -p www/fonts
cp duroos.html www/index.html
cp conduite/fonts/cairo.ttf conduite/fonts/geeza-pro.ttf www/fonts/
cp icon-duroos-192.png icon-duroos-512.png www/ 2>/dev/null || true
cp capacitor.config.json capacitor.config.json.bak
MANIFEST="$ROOT/android/app/src/main/AndroidManifest.xml"
MANIFEST_BAK=$(mktemp)
if [ -f "$MANIFEST" ]; then cp "$MANIFEST" "$MANIFEST_BAK"; fi
restore_config() {
  cd "$ROOT"
  cp capacitor.config.json.bak capacitor.config.json
  rm -f capacitor.config.json.bak
  if [ -s "$MANIFEST_BAK" ]; then cp "$MANIFEST_BAK" "$MANIFEST"; fi
  rm -f "$MANIFEST_BAK"
}
trap 'restore_config' EXIT
cp capacitor-duroos.config.json capacitor.config.json
if [ ! -d android ]; then
  npx cap add android
fi
# Repo checkouts can contain only the few tracked Android customisation files.
# Fill in the missing Capacitor template without overwriting those files.
if [ ! -x android/gradlew ]; then
  echo "Repairing partial Android platform from the Capacitor template..."
  mkdir -p android
  tar --keep-old-files -xzf node_modules/@capacitor/cli/assets/android-template.tar.gz -C android 2>/dev/null || true
fi
npx cap sync android
sed -i 's/namespace "com[^"]*"/namespace "com.syrian020.loop"/; s/applicationId "com[^"]*"/applicationId "com.syrian020.loop"/' "$ROOT/android/app/build.gradle"
# The shared Android directory is reused by several app build scripts, so make
# sure MainActivity exists in this app's package before changing applicationId.
JAVA_DIR="$ROOT/android/app/src/main/java/com/syrian020/loop"
mkdir -p "$JAVA_DIR"
MAIN_TEMPLATE="$ROOT/android/app/src/main/java/com/getcapacitor/myapp/MainActivity.java"
if [ ! -f "$MAIN_TEMPLATE" ]; then
  MAIN_TEMPLATE=$(find "$ROOT/android/app/src/main/java" -name MainActivity.java 2>/dev/null | head -1)
fi
if [ -n "$MAIN_TEMPLATE" ] && [ "$MAIN_TEMPLATE" != "$JAVA_DIR/MainActivity.java" ]; then
  cp "$MAIN_TEMPLATE" "$JAVA_DIR/MainActivity.java"
fi
if [ -f "$JAVA_DIR/MainActivity.java" ]; then
  sed -i 's/package [^;]*/package com.syrian020.loop/' "$JAVA_DIR/MainActivity.java"
fi
rm -rf "$ROOT/android/app/src/main/java/com/getcapacitor"
# Copy LOOP alarm system (ported from sa3a/tokwik) into the app package.
cp "$ROOT/loop-alarm/AlarmActivity.java" "$ROOT/loop-alarm/AlarmReceiver.java" "$ROOT/loop-alarm/AlarmScheduler.java" "$ROOT/loop-alarm/AlarmWakePlugin.java" "$ROOT/loop-alarm/BootReceiver.java" "$ROOT/loop-alarm/AlarmRingService.java" "$JAVA_DIR/" 2>/dev/null || true
cp "$ROOT/loop-alarm/MainActivity.java" "$JAVA_DIR/MainActivity.java" 2>/dev/null || true
# The shared manifest belongs to other apps in this repository and registers
# alarm/wallpaper components whose Java classes are not part of Duroos. Strip
# those components only for this build; the trap above restores the manifest.
if [ -f "$MANIFEST" ]; then
  python3 - "$MANIFEST" <<'PYEOF'
import sys
import xml.etree.ElementTree as ET
path = sys.argv[1]
android = 'http://schemas.android.com/apk/res/android'
ET.register_namespace('android', android)
tree = ET.parse(path)
root = tree.getroot()
app = root.find('application')
targets = {'.HourlySpeakService', '.ClockWallpaperService'}
if app is not None:
    for elem in list(app):
        if elem.attrib.get('{' + android + '}name') in targets:
            app.remove(elem)
tree.write(path, encoding='utf-8', xml_declaration=True)
PYEOF
fi
STRINGS="$ROOT/android/app/src/main/res/values/strings.xml"
if [ -f "$STRINGS" ]; then
  sed -i 's|<string name="app_name">.*</string>|<string name="app_name">LOOP</string>|' "$STRINGS"
  sed -i 's|<string name="title_activity_main">.*</string>|<string name="title_activity_main">LOOP</string>|' "$STRINGS"
fi
ICON_SRC="$ROOT/icon-duroos-512.png"
MIPMAP="$ROOT/android/app/src/main/res"
if [ -f "$ICON_SRC" ] && command -v convert >/dev/null 2>&1; then
  mkdir -p "$MIPMAP/mipmap-mdpi" "$MIPMAP/mipmap-hdpi" "$MIPMAP/mipmap-xhdpi" "$MIPMAP/mipmap-xxhdpi" "$MIPMAP/mipmap-xxxhdpi"
  convert "$ICON_SRC" -resize 48x48 "$MIPMAP/mipmap-mdpi/ic_launcher.png"
  convert "$ICON_SRC" -resize 108x108 "$MIPMAP/mipmap-mdpi/ic_launcher_foreground.png"
  convert "$ICON_SRC" -resize 48x48 "$MIPMAP/mipmap-mdpi/ic_launcher_round.png"
  convert "$ICON_SRC" -resize 72x72 "$MIPMAP/mipmap-hdpi/ic_launcher.png"
  convert "$ICON_SRC" -resize 162x162 "$MIPMAP/mipmap-hdpi/ic_launcher_foreground.png"
  convert "$ICON_SRC" -resize 72x72 "$MIPMAP/mipmap-hdpi/ic_launcher_round.png"
  convert "$ICON_SRC" -resize 96x96 "$MIPMAP/mipmap-xhdpi/ic_launcher.png"
  convert "$ICON_SRC" -resize 216x216 "$MIPMAP/mipmap-xhdpi/ic_launcher_foreground.png"
  convert "$ICON_SRC" -resize 96x96 "$MIPMAP/mipmap-xhdpi/ic_launcher_round.png"
  convert "$ICON_SRC" -resize 144x144 "$MIPMAP/mipmap-xxhdpi/ic_launcher.png"
  convert "$ICON_SRC" -resize 324x324 "$MIPMAP/mipmap-xxhdpi/ic_launcher_foreground.png"
  convert "$ICON_SRC" -resize 144x144 "$MIPMAP/mipmap-xxhdpi/ic_launcher_round.png"
  convert "$ICON_SRC" -resize 192x192 "$MIPMAP/mipmap-xxxhdpi/ic_launcher.png"
  convert "$ICON_SRC" -resize 432x432 "$MIPMAP/mipmap-xxxhdpi/ic_launcher_foreground.png"
  convert "$ICON_SRC" -resize 192x192 "$MIPMAP/mipmap-xxxhdpi/ic_launcher_round.png"
fi
cd android
./gradlew $GRADLE_INIT assembleDebug
cp app/build/outputs/apk/debug/app-debug.apk "$ROOT/duroos-debug.apk"
echo "Duroos APK ready at: $ROOT/duroos-debug.apk"
