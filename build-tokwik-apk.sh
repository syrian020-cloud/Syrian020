#!/usr/bin/env bash
set -e

export ANDROID_HOME=${ANDROID_HOME:-/home/ubuntu/android-sdk}
export PATH="$PATH:$ANDROID_HOME/cmdline-tools/latest/bin:$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator"

ROOT=$(pwd)

# Build the Capacitor web assets for the tokwik app
rm -rf www
mkdir -p www
cp -r tokwik/. www/

# Optional: use Aliyun mirrors to avoid Maven Central rate-limiting in some regions
GRADLE_INIT=""
if [ "$USE_ALIYUN" = "1" ] && [ -f "$ROOT/init.gradle" ]; then
  echo "Using Aliyun Maven mirrors via init.gradle..."
  GRADLE_INIT="--init-script ../init.gradle"
fi

# Swap Capacitor config for the tokwik package and restore after build
cp "$ROOT/capacitor.config.json" "$ROOT/capacitor.config.json.bak"
cp "$ROOT/capacitor-tokwik.config.json" "$ROOT/capacitor.config.json"
restore_config() {
  cd "$ROOT"
  cp capacitor.config.json.bak capacitor.config.json
  rm -f capacitor.config.json.bak
}
trap 'restore_config' EXIT

if [ ! -d android ]; then
  npx cap add android
fi

npx cap sync android

# Apply the tokwik package id and app name to the Android project
sed -i -E 's@namespace "com\.syrian020\.(convip|pickling|piclib|tokwik)"@namespace "com.syrian020.tokwik"@; s@applicationId "com\.syrian020\.(convip|pickling|piclib|tokwik)"@applicationId "com.syrian020.tokwik"@' android/app/build.gradle
python3 - <<'PYEOF'
import re
p='android/app/src/main/res/values/strings.xml'
s=open(p).read()
s=re.sub(r"<string name=\"app_name\">[^<]*</string>","<string name=\"app_name\">WiK</string>",s); s=re.sub(r"<string name=\"title_activity_main\">[^<]*</string>","<string name=\"title_activity_main\">WiK</string>",s)
s=re.sub(r'<string name="title_activity_main">[^<]*</string>','<string name="title_activity_main">tokwik</string>',s)
s=re.sub(r'com\.syrian020\.(convip|pickling|piclib)','com.syrian020.tokwik',s)
open(p,'w').write(s)
PYEOF

# Permissions for alarms, notifications, vibration
MANIFEST="android/app/src/main/AndroidManifest.xml"
if ! grep -q SCHEDULE_EXACT_ALARM "$MANIFEST"; then
  python3 - "$MANIFEST" <<'PYEOF'
import sys
m=open(sys.argv[1]).read()
perms="""    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />
    <uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM" />
    <uses-permission android:name="android.permission.USE_EXACT_ALARM" />
    <uses-permission android:name="android.permission.USE_FULL_SCREEN_INTENT" />
    <uses-permission android:name="android.permission.RECEIVE_BOOT_COMPLETED" />
    <uses-permission android:name="android.permission.VIBRATE" />
    <uses-permission android:name="android.permission.WAKE_LOCK" />
    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
    <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
    <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
"""
open(sys.argv[1],'w').write(m.replace('</manifest>', perms + '</manifest>'))
PYEOF
fi

JDIR="android/app/src/main/java/com/syrian020"
for oldpkg in convip pickling piclib; do
  if [ -f "$JDIR/$oldpkg/MainActivity.java" ] && [ "$oldpkg" != "tokwik" ]; then
    mkdir -p "$JDIR/tokwik"
    sed -E 's/package com\.syrian020\.(convip|pickling|piclib);/package com.syrian020.tokwik;/' "$JDIR/$oldpkg/MainActivity.java" > "$JDIR/tokwik/MainActivity.java"
    rm -rf "$JDIR/$oldpkg"
  fi
done

# Sync the app icon into the Android mipmap launcher icons
ICON_SRC="$ROOT/tokwik/icon-512.png"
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

echo "tokwik APK ready at: android/app/build/outputs/apk/debug/app-debug.apk"
