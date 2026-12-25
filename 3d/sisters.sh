# usage: sisters.sh <workdir> [episodes...]  (three frame ranges at a time)
W=$1; shift; cd "$(dirname "$0")"; declare -A N=([10]=copycat [11]=hide-and-seek [12]=last-cookie [13]=first-fire [14]=midnight-countdown [15]=wont-sleep [16]=giant-bubble)
mkdir -p ../videos
for e in ${@:-10 11 12 13 14 15 16}; do rm -rf $W/q$e
 for r in 0:200:1 200:400:1 400:600:1; do node render3d.js sisters3d.bundle.js $W/q$e $r 1080 1920 $e & done; wait
 c=$(ls $W/q$e | wc -l); [ $c = 600 ] || { echo "EP$e BAD $c"; continue; }
 O=../videos/${N[$e]}.mp4
 ffmpeg -loglevel error -y -framerate 30 -i $W/q$e/f%04d.jpg -i $W/a$e.wav -af loudnorm=I=-15:TP=-1.5:LRA=11 -ar 48000 -ac 2 -c:v libx264 -crf 18 -preset fast -vf "scale=in_range=pc:out_range=tv,format=yuv420p" -c:a aac -b:a 192k -t 20 -movflags +faststart $W/t$e.mp4 && mv $W/t$e.mp4 $O
 ffmpeg -loglevel error -y -i $O -vf "fps=1.2,scale=200:-1,tile=12x2" -frames:v 1 $W/w$e.png; rm -rf $W/q$e; echo "DONE $e"
done
