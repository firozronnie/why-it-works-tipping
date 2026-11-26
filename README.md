# Tipping Render — "Why Does America Tip for Everything?"

Full 7 min 50 s Remotion + three.js video for the Why It Works channel, Video 1
(1920×1080 landscape, 30fps, 14,124 frames, voiceover
`public/video-1-tipping-voice.mp3`).

## Style

Rich saturated 3D world + flat 2D rigged characters (big round white heads, dot
eyes, thick black outlines, visible neck). Characters walk, gesture and react
like humans. A visible camera move in every shot. Detail is built, not painted:
coffee shop, medieval manor, Pullman train, union hall, frozen $2.13, Tokyo
street, Paris café, Times Square, Capitol.

## Structure

- `src/TippingFull.tsx` — the single `TippingFull` composition (voice + HUD).
- `src/scene/shots-tipping.ts` — ~60 beats mapping the 289 planned shots to
  sets, cameras, characters and HUD numbers.
- `src/scene/sets.tsx`, `src/scene/sets2.tsx` — 27 sets, each with its own
  deliberate palette.
- `src/scene/tipping-props.tsx` — the SHOW-IT props ($5 cup, tip tablet,
  Pullman car, $2.13 ice block, 7-states map, receipt, taxi meter…).
- `src/scene/driver.tsx` — rigged flat-2D character (reused from the proven
  Speed Camera build, plus cheer/bow/wave poses and a cap).

## Render

Rendered on GitHub Actions (GitHub runners have no GPU, so the render uses
`--gl=swangle` — SwiftShader software WebGL — see `remotion.config.ts`).

Pushing to `main` triggers `.github/workflows/render-video.yml`, which runs:

```
npx remotion render TippingFull out/tipping-full.mp4 --gl=swangle --codec=h264 --overwrite
```

The mp4 (~230 MB) is uploaded as an artifact and is NEVER committed back
(over GitHub's 100 MB push limit); only `out/render-status.json` and
`out/render-log-tail.txt` are committed.

## Verify (stills only — never render the full video locally)

```
npx tsc --noEmit
npx remotion still TippingFull still.png --frame 150
```
