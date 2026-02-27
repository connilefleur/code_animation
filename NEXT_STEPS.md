# Next Steps

## Immediate

1. Validate scene 01 shape visually against bottle reference (`inspo/bottle_logo.png`).
2. If approved, propagate the exact same analemma geometry to scenes 02-10.
3. Rework scenes 02-10 according to the original 10 prompt concepts (keep style variations, keep brand consistency).

## Scene 01 acceptance checks

- Analemma centered on vertical axis.
- Narrow overall width.
- Small loop at bottom, larger loop at top.
- Temporary black background is enabled for evaluation (remove after final approval if requested).

## Brand constraints

- Yellow analemma/logo: `#FAF138`
- Blue support color/text: `#B6DCF7`
- Wordmark style should follow `inspo/text.png` (stacked `sun` / `matters`).

## Render/preview workflow

- Use `npm run review` (fixed to `http://localhost:9010`).
- If port 9010 is occupied, command fails by design (`strictPort` enabled).
