# Crimson Crash Implementation Plan

> **For agentic workers:** Execute the approved video using the existing local template. Parent orchestrates audio preparation and final checks; designer owns the generated Remotion project and all visual changes.

**Goal:** Render the user's 42.466667-second clip as an original Crimson Crash code-lyric video.

**Architecture:** Clone the bundled template into `december-remotion/`, preserving local `skills/`. Choreography lives in `src/song.ts`; audio is copied/extracted into `public/song.mp3`; preset and composition defaults live in `src/Root.tsx`. Reuse the existing render pipeline, with bounded fixes if host tooling differs.

**Tech Stack:** React, TypeScript, Remotion 4, FFmpeg, local Whisper.

## Global Constraints
- 1080×1920; 60fps; 2548 frames (42.466667 seconds).
- Preset `crimson-crash`, original audio from zero, opening text `penis never permanent`.
- No watermark; keyboard volume 0.12; output `/home/alif/Downloads/Video/december-crimson-crash.mp4`.
- No commits/push, no source deletion, no edits to the ignored skill template.

### Task 1: Audio and choreography contract
- [x] Extract complete source audio to `december-remotion/public/song.mp3` after scaffold.
- [x] Generate short-segment local Whisper alignment in `/tmp/opencode/crimson-crash/aligned.json`.
- [x] Save corrected source-relative phrases in `docs/december-timing.json`; mark approximate alignment provenance.

### Task 2: Working composition (designer)
- [x] Run `node skills/code-lyric-video/scripts/init_project.mjs --target december-remotion --style crimson-crash` once against the new target.
- [x] Reuse compatible dependency cache or install compatible published dependencies; preserve lockfile.
- [x] Replace demo choreography and metadata in `december-remotion/src/song.ts`, using the timing contract from parent.
- [x] Configure MAIN defaults to full duration, source offset zero, correct theme/preset and subtle SFX.
- [x] Validate `npm run typecheck`; render and inspect four key PNGs covering opener, autocomplete, climax and outro. Save commands and exit statuses.

### Task 3: Render and delivery
- [x] Reconcile designer edits and corrected phrase timing before full render.
- [x] Run template render CLI for 60fps curved OLED. Host FFmpeg filters piped to bundled libx264 encoder; completed successfully.
- [x] Inspect ffprobe output: 1080×1920, 60/1 fps, H.264, AAC 48kHz, 2548 frames, video 42.466667 seconds / container 42.474 seconds.
- [x] Extract and inspect encoded opener/outro frames; complete lyric strings visible. Full decode `ffmpeg -v error -i out/december-crimson-crash-tiktok-hd.mp4 -f null -` exited 0. Original audio retained; word-perfect sync not certified.
- [x] Deliver one final copy at `/home/alif/Downloads/Video/december-crimson-crash.mp4`; checksum matches encoded output. Reproduction commands in README.

### Timing revision: opening word at 00:05.000
- [x] Confirm user requirement: complete word `penis` visible at frame 300; no opener lyric before it. Original ASR start of zero included instrumental music.
- [x] Add a regression for frames 0–299, initial word at frame 300, continued typing, and unchanged remaining song contract; implement phrase-local onset and initial reveal.
- [x] Reconcile actual glyph rendering: frame-300 review found the initial word too dim despite passing schedule assertions. Designer corrected initial glyph opacity and active-line treatment without changing later glyph fades or schedules.
- [x] Run reconciled timing/render regression and typecheck; inspect onset stills. Parent reviewed frames 299 and 300: absent before onset, complete bright word at 5.000 seconds. Full render command repeats regression and typecheck before encoding.
- [x] Render and decode full revised video; inspect encoded frames before/on onset and later checkpoints. First attempt was stopped by the 120-second shell limit; retry with 3600000 ms completed. Full decode and extraction exited 0; encoded frames 299/300 confirm absent/visible word, frames 1500/2400 reviewed for later content.
- [x] Deliver separate revision `/home/alif/projek-alif/konten-lagu-alip/december-crimson-crash-revisi-5s.mp4`, preserving original export. 47,341,085 bytes, H.264 1080×1920 60fps, 2548 frames, AAC 48kHz; container 42.474s. Matching SHA-256 `32f599fb24bd1fd58e6629d1184e62f803bf8f482ce1466971c817c50721be6f`. Evidence: `december-remotion/qa/revision-opener-timing/delivery.json` and `full-render-retry.log`.
