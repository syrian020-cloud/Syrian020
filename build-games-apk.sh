#!/usr/bin/env bash
set -e

export ANDROID_HOME=${ANDROID_HOME:-/home/ubuntu/android-sdk}
export PATH="$PATH:$ANDROID_HOME/cmdline-tools/latest/bin:$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator"

ROOT=$(pwd)

rm -rf www
mkdir -p www/data

cp data/gamesdata.js www/data/
cp games.html www/index.html
cp games.html www/games.html
cp games-content.js www/
cp manifest-games.json www/manifest-games.json
cp icon-games-192.png icon-games-512.png www/

# Optional: use Aliyun mirrors to avoid Maven Central rate-limiting in some regions
GRADLE_INIT=""
if [ "$USE_ALIYUN" = "1" ] && [ -f "$ROOT/init.gradle" ]; then
  echo "Using Aliyun Maven mirrors via init.gradle..."
  GRADLE_INIT="--init-script ../init.gradle"
fi

# Swap Capacitor config for the games package and restore after build
cp "$ROOT/capacitor.config.json" "$ROOT/capacitor.config.json.bak"
cp "$ROOT/capacitor-games.config.json" "$ROOT/capacitor.config.json"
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
trap 'restore_config; restore_tokwik' EXIT

npx cap sync android

# Force app identity (cap sync does not rewrite these)
sed -i 's/namespace "com[^"]*"/namespace "com.syrian020.jeux"/; s/applicationId "com[^"]*"/applicationId "com.syrian020.jeux"/' android/app/build.gradle

STRINGS="$ROOT/android/app/src/main/res/values/strings.xml"
if [ -f "$STRINGS" ]; then
  sed -i 's|<string name="app_name">.*</string>|<string name="app_name">Jeux de langue</string>|' "$STRINGS"
  sed -i 's|<string name="title_activity_main">.*</string>|<string name="title_activity_main">Jeux de langue</string>|' "$STRINGS"
fi

# Ensure MainActivity exists in the jeux package
mkdir -p android/app/src/main/java/com/syrian020/jeux
if [ ! -f android/app/src/main/java/com/syrian020/jeux/MainActivity.java ]; then
  printf 'package com.syrian020.jeux;\n\nimport com.getcapacitor.BridgeActivity;\n\npublic class MainActivity extends BridgeActivity {}\n' > android/app/src/main/java/com/syrian020/jeux/MainActivity.java
fi

ICON_SRC="$ROOT/icon-games-512.png"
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

echo "Games APK ready at: android/app/build/outputs/apk/debug/app-debug.apk"
