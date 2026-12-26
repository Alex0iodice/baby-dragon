# baby-dragon

A 3D cartoon Shorts series about a baby dragon, drawn entirely with code.

- `3d/dragon3d.js` - the dragon (pass a colour set to get his baby sister)
- `3d/common.js` - lights, camera, sparkles; `3d/meadow.js` - the meadow set
- `3d/scene1.js` - episode 1; `3d/season3d.js` - episodes 2-6; `3d/trilogy3d.js` - The Lost Egg (7-9)
- `3d/sisters3d.js` - brother and sister episodes (10-16), built from `3d/sets.js` (kitchen, forest, bedroom, cat) and `3d/fx.js`; sound in `sound-sisters.py`; render with `3d/sisters.sh`
- `3d/daily3d.js` - daily episodes (17+), using the shared characters in `3d/actor.js`; sound in `sound-daily.py`; render with `3d/daily.sh`
- `STORIES.md` - every story made so far, by type
- `3d/render3d.js` - turns a scene into frames
- `sound1.py`, `sound-season.py`, `sound-trilogy.py` - music and sound effects
- `season.js`, `episode1.js`, `dragon.js` - the flat versions (season timing comes from here)
- `videos/` - finished videos waiting to be scheduled

Build: `cd 3d && npm install`, then
`npx esbuild trilogy3d.js --bundle --minify --format=iife --outfile=trilogy3d.bundle.js`,
make the audio with `python3 sound-trilogy.py 7 <workdir>/a7.wav` (and 8, 9),
then `bash trilogy.sh <workdir>`. Needs Playwright with Chromium, ffmpeg and numpy.
