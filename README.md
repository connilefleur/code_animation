# Sun Matters Analemma

Motion Canvas 2D animation project configured for:

- Portrait output: `1080x1920`
- Transparent background (alpha-safe)
- PNG image-sequence rendering as the default exporter

## Live preview

```bash
npm run start:host
```

Open the URL shown in the terminal (for example `http://localhost:9000/`).
Code changes in `src/` hot-reload in the preview.

## Render with alpha channel

1. In the Motion Canvas UI, open the **Rendering** tab.
2. Confirm exporter is **Image sequence** and file type is **png**.
3. Render. Frames are saved to:

```bash
output/sun_matters_analemma/
```

PNG keeps alpha, so this is your master transparent output.

## Optional: encode transparent video

After rendering PNG frames:

```bash
npm run alpha:mov
```

Creates ProRes 4444 with alpha:

```bash
output/sun_matters_analemma_alpha.mov
```

Or:

```bash
npm run alpha:webm
```

Creates VP9 WebM with alpha:

```bash
output/sun_matters_analemma_alpha.webm
```
