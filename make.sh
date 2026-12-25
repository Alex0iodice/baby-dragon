set -e; n=$1; name=$2; W=$3
python3 sound-season.py $n $W/a$n.wav; rm -rf $W/r$n; node render-season.js $n $W/r$n
ffmpeg -loglevel error -y -framerate 30 -i $W/r$n/f%04d.jpg -i $W/a$n.wav -af loudnorm=I=-15:TP=-1.5:LRA=11 -ar 48000 -ac 2 -c:v libx264 -crf 17 -preset fast -vf "scale=in_range=pc:out_range=tv,format=yuv420p" -c:a aac -b:a 192k -t 20 -movflags +faststart $name.mp4
rm -rf $W/r$n; ffmpeg -loglevel error -y -i $name.mp4 -vf "fps=1,scale=160:-1,tile=20x1" -frames:v 1 $W/z$n.png
echo "$name $(ffprobe -v error -show_entries stream=nb_frames,width,height -show_entries format=duration,size -of csv=p=0 $name.mp4 | tr '\n' ' ') $(ffmpeg -hide_banner -i $name.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E '^\s+(I|Peak):' | tr '\n' ' ')"
