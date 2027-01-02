#!/usr/bin/env bash
# Puts the Torocrest icon on the Android launcher.
set -e
RES=android/app/src/main/res
rm -rf $RES/mipmap-anydpi-v26
for d in mdpi hdpi xhdpi xxhdpi xxxhdpi; do
  cp ../csr/icon-192.png $RES/mipmap-$d/ic_launcher.png
  cp ../csr/icon-192.png $RES/mipmap-$d/ic_launcher_round.png
  rm -f $RES/mipmap-$d/ic_launcher_foreground.png
done
