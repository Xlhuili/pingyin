# Pinyin Playground (拼音小乐园)

A self-contained offline pinyin learning tool for first graders, focused on two common weak spots:

1. **Stroke order & tracing** — all 26 pinyin letters, four-line three-grid (四线三格) layout, animated stroke order with stroke names, freehand tracing, printable tracing worksheets, and one MP4 video per letter.
2. **Front vs. back nasal finals** — listening comparison cards, a mouth-movement comparison card for each group (lips / tongue / airflow side by side + an action-contrast line), and a 10-question quiz for an/ang, en/eng, in/ing, uan/uang, un/ong; quiz feedback repeats the mouth-action contrast.
3. **Confusing sounds** — listening comparison cards with the same mouth-movement comparison cards, and two quiz modes (pick the spelled pinyin / pick the right character) for z/zh, c/ch, s/sh, n/l, ei/ie, ui/iu, ü/u (34 word pairs); quiz feedback repeats the mouth-action contrast.
4. **Pronunciation & mouth movements** — all 63 pinyin items grouped by category (23 initials, 6 simple finals, 8 compound finals, 1 special final er, 5 front nasals, 4 back nasals, 16 whole-syllable recognition items), each with audio, reading (呼读音/范读/整体认读), examples, detailed articulation notes (lip shape, tongue position, airflow & voicing, practice tip), and a paired animated mouth diagram: a front-view face shows lip shape (open/round/spread, derived from the same lip parameters), while a side-view transparent-skin cross-section shows the tongue (5 control points, gradient fill, inner muscle contour, surface highlight) moving against the hard/soft palate and teeth; the lips open and protrude, the soft palate raises for oral airflow and lowers for nasal airflow, dashed arrows show oral (blue) vs nasal (green) airflow, an orange dot pulses when the vocal cords vibrate, and a live caption describes each phase (e.g. a → i slides, -n vs -ng endings, plosive release). Selecting a letter shows its static starting pose; clicking 「🔊 听发音」 plays the audio and runs the animation once (no loop), ending on the final pose.

## How to use

- **Online (GitHub Pages):** https://xlhuili.github.io/pingyin/ — public HTTPS page, no login needed, works on phones; redeploys automatically about a minute after each push to `main`.
- **Install as an app (PWA):** open the GitHub Pages URL on a phone or tablet, then:
  - iPhone / iPad (Safari): Share → Add to Home Screen.
  - Android (Chrome / Edge): menu → Install app / Add to Home screen.
  It then opens fullscreen with an app icon and works fully offline (all pages, audio and videos are precached by `sw.js`). After changing any static file, bump `VERSION` in `sw.js` so installed clients pick up the new cache.
- Open `index.html` directly in Safari, Chrome, or Edge (no server needed; the service worker is skipped on `file://`).
- Videos live in `videos/` — one MP4 per letter (`v.mp4` is ü) plus `videos/all.mp4` (all 26 letters back to back). Great for a phone or sharing.
- In the write tab: pick a letter, press **播放笔顺** to watch, press **描红** to trace on screen with a finger/mouse/stylus, **打印字帖** to print an A4 tracing sheet, **看视频** to play the MP4.

## Run as a persistent web service (macOS launchd)

To use the app from another device over Tailscale, a LaunchAgent serves this folder on the Mac mini's Tailscale address only:

- URL: `http://<MAC_TAILSCALE_IP>:8787/` (from any device in the same tailnet)
- Script: `scripts/serve.sh` — binds only to the Mac's Tailscale address on port 8787; auto-detects the IP via `tailscale ip -4` (override with `PINYIN_ADDR`, port with `PINYIN_PORT`) and waits for Tailscale to come up after boot.
- LaunchAgent: `~/Library/LaunchAgents/com.lixihui.pinyin-web.plist` — `RunAtLoad` + `KeepAlive`, runs at login and restarts if it exits.
- Log: `/tmp/pinyin-web.log`

Management commands:

- Status: `launchctl print gui/$(id -u)/com.lixihui.pinyin-web | head -20`
- Stop: `launchctl bootout gui/$(id -u)/com.lixihui.pinyin-web`
- Start: `launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/com.lixihui.pinyin-web.plist`
- Restart: stop then start

## Files

- `index.html` — the whole app (UI, stroke animation, tracing canvas, nasal-final game).
- `letters.js` — stroke-order data (SVG paths, stroke names, zones, tips) for all 26 letters.
- `artic.js` — pronunciation data for all 63 pinyin items (category, reading, examples, lip/tongue/airflow notes, practice tip).
- `mouth.js` — mouth-cross-section animation: pose presets (tongue points + lip shape), per-item keyframes (pose, hold, airflow, caption) and the SVG animation renderer.
- `manifest.webmanifest`, `sw.js`, `icons/` — PWA support: app manifest, offline precache service worker, and app icons (SVG source + 192/512 PNG + 180 apple-touch-icon).
- `video.html` — deterministic 720x720 render page used to generate the MP4s.
- `audio/` — pronunciation clips for all modules (macOS Tingting TTS; 174 files).
- `videos/` — 26 per-letter MP4s + `all.mp4`.
- `scripts/`
  - `serve.sh` — serve the app on the Tailscale address (used by the LaunchAgent).
  - `gen_audio.sh` — regenerate the nasal-final pronunciation clips.
  - `gen_audio_confuse.sh` — generate the confusing-sounds clips (skips slugs that already exist).
  - `gen_audio_artic.sh` — generate the articulation-module clips (initials, finals, whole-syllable items; skips existing slugs).
  - `make_videos.mjs` — re-render all letter videos + `all.mp4` (`node scripts/make_videos.mjs [letter ...]`).
  - `cdp.mjs`, `shot.mjs`, `test_ui.mjs` — minimal DevTools-protocol helpers, screenshot tool, and UI smoke test (`node scripts/test_ui.mjs`).
  - `preview.html` — contact sheet of all 26 letters.

Requires macOS for audio generation (`say` + `afconvert`); video generation needs `ffmpeg` and a Chromium binary (path set in `scripts/cdp.mjs`).
