#!/bin/bash
set -eu
cd "$(dirname "$0")"
for n in monolith nova; do
  ffmpeg -loglevel error -y -i "$n.png" -quality 93 ../site/media/film/$n.webp
  ffmpeg -loglevel error -y -i "$n.png" -vf "scale=4800:-2,zoompan=z='1.00+0.044*(1-cos(on*PI/239))':x='(iw-iw/zoom)*0.69':y='(ih-ih/zoom)*0.52':d=240:s=1600x900:fps=24,format=yuv420p" -c:v libx264 -threads 5 -preset veryfast -crf 18 -movflags +faststart ../site/media/film/$n.mp4
done
