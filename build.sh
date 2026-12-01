#!/usr/bin/env bash
# Builds the CHSL Paper APK using only the local Android SDK + JDK (no Gradle download).
set -euo pipefail
cd "$(dirname "$0")"
ROOT="$(pwd)"

if [ -n "${ANDROID_HOME:-}" ]; then SDK="$ANDROID_HOME"; else SDK="$(cygpath -u "${LOCALAPPDATA:-$HOME}")/Android/Sdk"; fi
SDK="${SDK%/}"
BT="$SDK/build-tools/34.0.0"
JAR="$SDK/platforms/android-34/android.jar"
if [ ! -x "$BT/aapt2.exe" ] && [ ! -x "$BT/aapt2" ]; then BT="$(ls -d "$SDK"/build-tools/* | sort -V | tail -1)"; fi
[ -f "$JAR" ] || { echo "android.jar not found at $JAR"; exit 1; }

# Windows build-tools ship .exe / .bat wrappers; run the jars directly where needed.
ZIPALIGN="$BT/zipalign"; [ -x "$BT/zipalign.exe" ] && ZIPALIGN="$BT/zipalign.exe"
D8JAR="$BT/lib/d8.jar"
for v in 36.0.0 35.0.0 34.0.0 33.0.1; do
  if [ -f "$SDK/build-tools/$v/lib/d8.jar" ] && [ "$v" != "34.0.0" ] && [ "$v" != "33.0.1" ]; then
    D8JAR="$SDK/build-tools/$v/lib/d8.jar"; break
  fi
done
D8=(java -cp "$D8JAR" com.android.tools.r8.D8)
SIGN=(java -jar "$BT/lib/apksigner.jar")

VERSION_CODE="${VERSION_CODE:-1}"
VERSION_NAME="${VERSION_NAME:-1.0.0}"

echo "SDK      : $SDK"
echo "build-tools: $BT"
echo "platform : $JAR"

# Launcher icon PNGs (only if missing)
if [ ! -f app/res/mipmap-xxhdpi/ic_launcher.png ]; then
  echo "Rendering launcher icons..."
  java tools/IconGen.java
fi

rm -rf build
mkdir -p build/res build/gen build/classes build/dex build/apk release

echo "Compiling resources..."
"$BT/aapt2" compile --dir app/res -o build/res/res.zip

echo "Linking resources..."
"$BT/aapt2" link \
  -o build/apk/base.apk \
  -I "$JAR" \
  --manifest app/AndroidManifest.xml \
  -A app/assets \
  --java build/gen \
  --min-sdk-version 24 \
  --target-sdk-version 34 \
  --version-code "$VERSION_CODE" \
  --version-name "$VERSION_NAME" \
  build/res/res.zip

echo "Normalising asset paths..."
java tools/ZipFix.java build/apk/base.apk build/apk/fixed.apk
mv build/apk/fixed.apk build/apk/base.apk

# Sanity check: assets must be reachable as assets/questions/*.json
ASSET_COUNT="$(unzip -l build/apk/base.apk | grep -c 'assets/questions/' || true)"
echo "packed question files: $ASSET_COUNT"
[ "$ASSET_COUNT" -ge 1 ] || { echo "assets missing from apk"; exit 1; }

echo "Compiling java..."
SRCS="$(find app/src build/gen -name '*.java' | tr '\n' ' ')"
javac -nowarn -source 8 -target 8 -bootclasspath "$JAR" -encoding UTF-8 -d build/classes $SRCS

echo "Dexing..."
CLASSES="$(find build/classes -name '*.class' | tr '\n' ' ')"
"${D8[@]}" --release --lib "$JAR" --min-api 24 --output build/dex $CLASSES

echo "Packaging..."
cp build/apk/base.apk build/apk/app.apk
(cd build/dex && jar uf ../apk/app.apk classes.dex)
"$ZIPALIGN" -f 4 build/apk/app.apk build/apk/aligned.apk

KS="keystore/chsl.jks"
if [ ! -f "$KS" ]; then
  echo "Creating signing key..."
  mkdir -p keystore
  keytool -genkeypair -v -keystore "$KS" -storepass chslpaper -keypass chslpaper \
    -alias chslpaper -keyalg RSA -keysize 2048 -validity 10000 \
    -dname "CN=CHSL Paper, OU=Mobile, O=PaperPen, L=New Delhi, ST=Delhi, C=IN" >/dev/null
fi

OUT="release/CHSL-Paper-$VERSION_NAME.apk"
"${SIGN[@]}" sign --ks "$KS" --ks-pass pass:chslpaper --key-pass pass:chslpaper \
  --ks-key-alias chslpaper --min-sdk-version 24 --out "$OUT" build/apk/aligned.apk

"${SIGN[@]}" verify --print-certs "$OUT" >/dev/null && echo "Signature OK"
rm -f release/app-debug.apk
ls -lh "$OUT"
echo "--- badging ---"
"$BT/aapt2" dump badging "$OUT" | head -6
echo "BUILD OK -> $ROOT/$OUT"
