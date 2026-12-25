W=$1; cd "$(dirname "$0")"; N=(x x glitter-sneeze giant-marshmallow sleeping-cat balloon shadow-dance lost-egg-part1 lost-egg-part2 lost-egg-part3)
for e in 7 8 9; do rm -rf $W/q$e
 for r in 0:200:1 200:400:1 400:600:1; do node render3d.js trilogy3d.bundle.js $W/q$e $r 1080 1920 $e & done; wait
 c=$(ls $W/q$e | wc -l); [ $c = 600 ] || { echo "EP$e BAD $c"; continue; }
 O=../${N[$e]}-3D.mp4
 ffmpeg -loglevel error -y -framerate 30 -i $W/q$e/f%04d.jpg -i $W/a$e.wav -af loudnorm=I=-15:TP=-1.5:LRA=11 -ar 48000 -ac 2 -c:v libx264 -crf 18 -preset fast -vf "scale=in_range=pc:out_range=tv,format=yuv420p" -c:a aac -b:a 192k -t 20 -movflags +faststart $O
 ffmpeg -loglevel error -y -i $O -vf "fps=1,scale=160:-1,tile=20x1" -frames:v 1 $W/w$e.png; rm -rf $W/q$e; echo "DONE $e $(ffprobe -v error -show_entries format=duration,size -of csv=p=0 $O)"
done
