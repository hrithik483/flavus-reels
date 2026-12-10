# Flavus Organic: weekly reel factory

This file is the playbook for the weekly Claude run. Follow it exactly. Owner: Hritik (hrithik483).

## 1. Scope

- Product: **Ashwagandha powder only** until this file says otherwise.
- Output per run: **8 reels**, queued in Notion for Make.com to post.
- Language: Hinglish, written the way someone in their 20s texts. Short lines.

## 2. Schedule (IST, Asia/Kolkata)

- Run: Saturday ~11:00.
- Slots filled each run (next 8): Sun 12:00, Sun 18:00, Mon 18:00, Tue 18:00, Wed 18:00, Thu 18:00, Fri 18:00, Sat 18:00.
- Make.com posts inside 12:00–12:20 and 18:00–18:20 IST (checks every 15 min), so slot times must stay on 12:00 or 18:00.
- Make.com also runs Friday 23:00–23:20 IST to collect Instagram insights (see section 11). It never posts in that window.
- Skip any slot that already has a row (no double booking).

## 3. Ideas

Before planning, do sections 11 (learn) and 12 (research). Their decisions decide this week's angles and mix.

- Pull angles from: the Notion page "Flavus Organic - Think New Product" (4 leverage points: Trust architecture, Ritual design, Before/After/Bridge, Newsjacking; weekly rhythm with a Thursday newsjack) and the pack label facts below.
- Before choosing, read the Angle column of the last 6 weeks in the Notion queue. Never repeat an angle within 6 weeks.
- Mix per week: 2 ritual/how-to, 2 trust/origin/quality checks, 1 myth vs fact, 1 relatable everyday-stress scene, 1 newsjack (only if a real, verifiable trend exists; else another ritual), 1 brand/founder-style honest note.

## 4. Look and sound (from the "FO - Short Videos" chat, approved)

- 9:16, 1080×1920, 30 fps, **10 s**, H.264 (high, closed GOP) + AAC 128 kbps stereo ≤ 48 kHz, SDR, `-movflags +faststart`. **Video bitrate ≤ 4 Mbps** (Instagram API max is 5 Mbps): `-b:v 3500k -maxrate 4000k -bufsize 8000k -g 60 -keyint_min 60 -sc_threshold 0 -flags +cgop`. File ~5 MB.
- Flat paper-cut illustration, paper grain that always moves slightly, one colour shift per reel caused by something on screen.
- Signature motion in every reel: golden powder dust that falls and forms a shape (root, moon, icons, CTA).
- Fonts: Fraunces (big lines) + Hanken Grotesk (labels). Sentence case, no full stops.
- Palette: forest green #2F4A2C / brand green #2D5F2E, root brown #6B4A2E, turmeric gold #D9A441, kraft #D6A35C, cream #F3EBDD. No purple, neon or glow.
- Powder colour on screen: pale cream (matches the real product), never rich brown.
- Hook fully visible at frame 0, bright first frame. Text inside Instagram safe zones (keep top 250 px, bottom 400 px and right 160 px clear of key text).
- Always end on the real pack: `assets/ashwagandha/pack-front-cutout.png`. Logo: `assets/logo-transparent.png`.
- Sound: synthesised sound effects baked into the MP4 (tick, whoosh, spoon clink, chime and so on). No music tracks, no trending audio.

## 5. Compliance gate (fail = Status Hold, never Ready)

Banned on screen and in captions: cure, treat, heal, disease, cortisol, hormone/hormonal balance, testosterone, fertility, lactation, pregnancy benefits, weight loss/weight management, blood sugar, diabetes, liver, detox, toxins, bloating, hair growth, anxiety disorder, insomnia (use "restless nights"), clinically proven, lab tested (unless a lab report is added to `assets/`), "5000 years" (use "used for centuries"), any price or discount, competitor names or look-alike jars, "fake" claims about other brands.

Allowed framing: everyday stress, calm evenings, focus, energy, routine, ritual, taste, how to use, how to spot quality (smell, colour, clean label). Only use support words printed on our pack: stress relief, energy, sleep, endurance, calm, focus.

Pack facts you may use: 100% Ashwagandha (Withania somnifera) root; ½–1 tsp with warm milk or water, once or twice daily; best for working professionals, athletes, parents and hustlers; packed in Bailpokhra, Nainital, Uttarakhand.

If a reel mentions daily use for wellness, add on-screen or in caption: "Pregnant, nursing or on medication? Ask your doctor first."

CTA: "Save this", "Share with someone who needs this" or "Link in bio". Never "comment X for the link" (nobody is there to reply).

## 6. Caption

- Max 2,000 characters; 3–5 hashtags at the end; always include #flavusorganic and #ashwagandha.
- 2–4 short Hinglish lines + CTA. No price, no banned words.

## 7. Quality gate (fail = Hold)

Check with ffprobe and a contact sheet: duration 9.5–10.5 s, 1080×1920, audio stream present, video bitrate ≤ 4.5 Mbps, file < 8 MB, hook readable at 0.0 s, no text in unsafe zones, pack visible in the last 1.5 s.

## 8. Publish

1. Save as `reels/YYYY-MM-DD-HHMM-short-slug.mp4` (slot time, IST). Commit and push to `main`.
2. Public URL: `https://hrithik483.github.io/flavus-reels/reels/<file>.mp4`. In the same commit, add `reels/<batch>.txt` listing the 8 filenames. The shell cannot reach github.io, so check with WebFetch on `https://hrithik483.github.io/flavus-reels/reels/<batch>.txt` (retry every 2 min, up to 20 min). Queue rows only after it loads, because that means the deploy with the videos is live.
3. Add one row per reel to Notion data source `collection://42c97883-34cc-81ec-b35e-000b31f534d7` (Reel queue):
   - Reel: short title · Post at: slot with `+05:30`, is_datetime = 1 · Status: Ready (or Hold if a gate failed, with the reason in Error)
   - Caption · Video URL · Product: Ashwagandha · Angle · Batch: ISO week, e.g. 2026-W50

## 9. Housekeeping

- Delete from `reels/` any MP4 whose Notion row is Posted and whose Post at is older than 14 days.
- Rows stuck on "Posting" for more than 12 h: set to Failed with Error "stuck in Posting".
- Never touch rows set to Hold by Hritik.
- Delete `reels/<batch>.txt` files older than 14 days.
- Once a month (first run of the month): remove deleted files from GitHub history too, so old reels are really gone. In the clone: `git checkout --orphan fresh && git add -A && git commit -m "Monthly history reset" && git branch -D main && git branch -m main && git push -f origin main`. Then check the current week's `<batch>.txt` still loads with WebFetch before queueing.
- At the end of the run, delete the working folder (`/home/claude/work`) and the rendered frames.

## 10. Weekly report (push notification)

One short message: last week posted / failed / held (with reasons), the best and weakest reel of the last measured week (saves and shares per 100 reach), what changed in this week's plan because of it, this week's 8 angles, anything that needs Hritik.

## 11. Learn from results (every run, before planning)

Make.com writes raw Instagram numbers into the **Insights** column every Friday night, for reels posted 3+ days earlier (one snapshot per reel).

1. Backfill: for Posted rows with an empty **Media ID**, get the account's recent posts with the Make RPC `Media` (app `instagram-business` v1, connection 13648862, accountId 17841476190634832) and match by the caption's first line. Write the ID into **Media ID**. Rows without an ID never get insights.
2. Parse each new **Insights** text (`views=…; reach=…; likes=…; comments=…; shares=…; saved=…; ig_reels_avg_watch_time=… (ms); reels_skip_rate=… (%)`) into the number columns Views, Reach, Likes, Comments, Shares, Saves and Avg watch (s) (ms ÷ 1000, one decimal).
3. Score each reel: saves + shares per 100 reach (main score), average watch time, skip rate (lower is better).
4. Compare by Angle category (the weekly mix types in section 3) over the last 4 measured weeks. Need at least 2 reels in a category before judging it.
5. Decide, within the rules: the top category may take 1 extra slot from the weakest one this week (the weekly mix may shift by at most 1 slot per category). If skip rate is above 60%, rewrite the first-second hook style for that category. Never relax the compliance gate to chase numbers.
6. Write one row to **Flavus research & learning log** (Notion, on the page "Flavus Organic - Think New Product"; data source `collection://43297883-34cc-814e-a135-000bd963c584`): Week (ISO), Run date, Posts measured, Top posts (title + score + link), What worked, What did not, Research found, Decisions for next batch, Sources.

## 12. Research (every run, about 10 minutes)

Use web search. Keep sources; skip anything you cannot verify.
- Ashwagandha and Ayurveda wellness talk in India this week: questions people ask, myths going round (feeds the myth vs fact reel).
- What other Indian Ayurveda / supplement brands post on Instagram (formats and hooks only; never name or show them).
- One verifiable news or seasonal hook for the Thursday newsjack (weather, festival, work-stress news). If none, say so.
- Any change to Indian ad rules for health or Ayurvedic claims (ASCI, FSSAI, AYUSH). If something changes the compliance gate, put the reels on Hold and flag it to Hritik.
Log findings and links in the learning log row (section 11, step 6).
