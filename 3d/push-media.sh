# usage: push-media.sh <folder of mp4s>   replaces the daily-media branch with one commit holding only these videos
set -e; R=$(cd "$(dirname "$0")/.." && pwd); D=$(cd "$1" && pwd); I=$(mktemp -u)
cd "$R"; export GIT_INDEX_FILE=$I
for f in "$D"/*.mp4; do b=$(git hash-object -w "$f"); git update-index --add --cacheinfo 100644,$b,"$(basename "$f")"; done
c=$(git commit-tree $(git write-tree) -m "${MSG:-Current daily videos}"); rm -f $I; git push -f origin $c:refs/heads/daily-media 2>&1 | tail -1
