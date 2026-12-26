# usage: daily.sh <workdir with aNN.wav> <outdir> NN:name [NN:name ...]   renders daily3d.bundle.js, checks, muxes
W=$1; O=$2; shift 2; cd "$(dirname "$0")"; mkdir -p $O
for a in "$@"; do e=${a%%:*}; f=$O/${a#*:}.mp4; rm -rf $W/q$e
 for r in 0:200:1 200:400:1 400:600:1; do node render3d.js ${BUNDLE:-daily3d.bundle.js} $W/q$e $r 1080 1920 $e >/dev/null & done; wait
 c=$(ls $W/q$e | wc -l); [ $c = 600 ] || { echo "EP$e BAD $c"; continue; }
 ffmpeg -loglevel error -y -framerate 30 -i $W/q$e/f%04d.jpg -i $W/a$e.wav -af loudnorm=I=-15:TP=-1.5:LRA=11 -ar 48000 -ac 2 -c:v libx264 -crf 18 -preset fast -vf "scale=in_range=pc:out_range=tv,format=yuv420p" -c:a aac -b:a 192k -t 20 -movflags +faststart $f
 ffmpeg -loglevel error -y -i $f -vf "fps=1.2,scale=200:-1,tile=12x2" -frames:v 1 $W/w$e.png; rm -rf $W/q$e
 echo "DONE $e $(ffprobe -v error -select_streams v -show_entries stream=width,height,nb_frames -of csv=p=0 $f) $(ffmpeg -hide_banner -i $f -vn -af ebur128 -f null - 2>&1 | grep 'I:' | tail -1)"
done
