# Agent Handoff

## Project

- Path: `/home/workstation/Desktop/Projects/sun_matters_analemma`
- Stack: Motion Canvas + Vite + TypeScript
- Target format: Portrait `1080x1920`, alpha-safe workflow via PNG sequence

## Current status

- 10 concept scenes exist and are wired in `src/project.ts`.
- User requested to pause global changes and first lock scene 01 shape.
- Scene 01 now uses a physically-based classic analemma curve (equation of time + declination), then modified per user feedback:
  - width reduced by 25%
  - vertically flipped so small loop is at bottom
- User requested a temporary black background while refining shape; this is active in scene 01.

## Files changed most recently

- `src/scenes/scene01_time_lapse_trace.tsx`
- `vite.config.ts`
- `package.json`
- `NEXT_STEPS.md`
- `AGENT_HANDOFF.md`

## Server behavior (important)

Port is now hard-locked to 9010 to avoid auto-switching:

- `vite.config.ts`:
  - `server.host = '0.0.0.0'`
  - `server.port = 9010`
  - `server.strictPort = true`
- npm scripts use `vite --strictPort`

Result: UI should always be at `http://localhost:9010`.
If 9010 is busy, startup fails instead of changing to another port.

## Commands

- Start review server: `npm run review`
- Build check: `npm run build`

## Pending user intent

After scene 01 shape is approved:

1. Apply the same approved analemma geometry to scenes 02-10.
2. Rework scenes 02-10 against the original prompt list (1..10 concepts).
3. Keep brand look from `inspo/text.png` and `inspo/bottle_logo.png`.

## Reference assets

- `inspo/bottle_logo.png`
- `inspo/text.png`
- `screenshot/` contains user review captures of incorrect intermediate states.
