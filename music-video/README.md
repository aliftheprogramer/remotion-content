# Konten lagu Alip

Remotion lyric-video workspace. Local style resources in `skills/` are readable by AI but excluded from Git.

## December — Crimson Crash

- Project: `december-remotion/`
- Source: `/home/alif/Downloads/videoplayback (online-video-cutter.com).mp4`
- Target: 1080×1920, 60fps, full 42.47-second source clip, curved crimson OLED/IDE animation.
- Intentional text-only opening: **penis never permanent**. The original vocals are unchanged.
- Timing provenance and corrected display text: `docs/december-timing.json`. Vocal alignment is approximate, based on local Whisper, not certified word-perfect sync.
- Opening timing revision: user confirmed the first vocal at 00:05. The revised export must reveal the complete word **penis** at frame 300 (5.000 seconds), with no opening lyric text in frames 0–299; subsequent phrases/audio remain unchanged.
- Verified revised export: `/home/alif/projek-alif/konten-lagu-alip/december-crimson-crash-revisi-5s.mp4` (original export retained). Reproduce with `cd december-remotion && node scripts/test-opener-timing.cjs && npm run typecheck && node scripts/render.mjs --mode tiktok --name december-crimson-crash-revisi-5s --concurrency 4`. Allow a long-running shell timeout. Encoded-frame review and matching delivery checksum recorded in `december-remotion/qa/revision-opener-timing/delivery.json`.
- Approved design: `docs/superpowers/specs/2026-12-01-crimson-crash-design.md`.

### Work locally

```bash
cd december-remotion
npm run studio
npm run typecheck
node scripts/render.mjs --mode tiktok --name december-crimson-crash
```

Source audio, dependency directories, and render intermediates are intentionally untracked. Keep a local `december-remotion/public/song.mp3` for audio playback; the original source file is not modified.

Final file: `/home/alif/Downloads/Video/december-crimson-crash.mp4` (47,216,888 bytes). Rendered and checked with ffprobe, full decode, and extracted opener/outro frames. H.264 1080×1920 at 60fps, 2548 frames; AAC 48kHz; container duration 42.474 seconds. No Git remote, commit, or push is created automatically.
