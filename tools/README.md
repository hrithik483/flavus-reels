# Reel tools

- `reel-template.html`: reel #1 (30-second night ritual). Canvas, deterministic `render(t)`, series skin. Copy it and change the scene functions and text for each new reel; keep the helpers, grain, palette and playback block.
- `build.py`: inlines the fonts (npm @fontsource/fraunces, @fontsource/hanken-grotesk) and the assets into `index.html`.
- `snap.mjs`: `node snap.mjs shots 0 2.5 5 7.5 9.8` for a contact sheet; `node snap.mjs frames ALL` renders 300 frames (10 s @ 30 fps).
- Encode: `ffmpeg -framerate 30 -i frames/f%05d.png -i sfx.wav -c:v libx264 -preset veryfast -profile:v high -b:v 3500k -maxrate 4000k -bufsize 8000k -g 60 -keyint_min 60 -sc_threshold 0 -flags +cgop -pix_fmt yuv420p -c:a aac -b:a 128k -ac 2 -shortest -movflags +faststart out.mp4`
- Setup in a fresh workspace: `npm i puppeteer-core@23 @fontsource/fraunces @fontsource/hanken-grotesk` (Chrome at /usr/bin/google-chrome).
- SFX: synthesise with numpy (clink, whoosh, sparkle, chime, plip, thud, pop over a soft pad); time each to an on-screen action.

- `get_images.py`: licensed real photos into `assets/library/` with a manifest (Wikimedia Commons search, or one Unsplash/Pexels image URL). Rules in RECIPE.md section 13.
- `screenshot.mjs`: screenshot of Flavus's own public pages with personal data painted out (`--redact`). Stops if the page shows a bot check.
- Both need their hosts allowed for the workspace shell: commons.wikimedia.org, upload.wikimedia.org, images.unsplash.com, images.pexels.com, and for screenshots www.etsy.com, i.etsystatic.com, flavusorganic.com.
