<div align="center">
  <img src="assets/logo.svg" width="96" alt="PopNine logo">
  <h1>PopNine</h1>
  <h3>Make your memories pop.</h3>
  <p>Turn 4–12 photos into a playful 2.5D collage with lacquered frames, pop-out subjects, and a blind-box collectible.</p>
  <p><b>Copyable prompts</b> · <b>Bring your own AI</b> · <b>Local compositor included</b> · <b>English / 中文 / 日本語 documentation</b></p>
  <p><b>English</b> | <a href="README.zh-CN.md">简体中文</a> | <a href="README.ja.md">日本語</a></p>
  <p><a href="https://zeyushawn.github.io/popnine/"><b>Open PopNine demo &amp; prompt guide ↗</b></a></p>
</div>

<div align="center">
  <img src="assets/introduction.jpg" width="100%" alt="Nine example input photos arranged into the actual PopNine poster">
</div>

## What is PopNine?

Your memories deserve more than a uniform nine-square grid. PopNine balances an asymmetric Bento layout around one central toy, using the actual pixels of your photos. A deterministic composition engine scores visual weight, detail and aspect ratio; foreground outlines create layered, out-of-bounds depth. The public website showcases the example and assembles ready-to-copy prompts for your own multimodal image-generation model. No photo upload, model calls, or payment on the website. The original browser-local compositor and optional local AI adapter remain in this repository.

> **Version 0.1** is a working 2.5D compositor, not true stereoscopic 3D. Local composition uses image statistics and heuristic subject extraction; semantic vision and individualized generated character art require configured model endpoints. The bundled cat and nine sample images are synthetic demonstration assets, not the creator's personal photographs.

## Use your own image model

1. Open the [demo and prompt guide](https://zeyushawn.github.io/popnine/), select 4–12 photos, a theme, title, palette, and prompt language.
2. Copy the prompt. In your own image-generation service that supports multiple references, upload the original photos and paste the prompt in the same conversation.
3. Request one poster, check all photos and identities, and refine as needed. The model may alter source pixels; quality, input limits, and fees depend on your provider. PopNine itself generates only text with zero model calls.

## Run the original local compositor

```sh
git clone https://github.com/zeyuShawn/popnine.git
cd popnine
python3 serve.py
```

Open **http://127.0.0.1:8765/studio.html**. Or serve the static files with `python3 -m http.server 8765` for the offline/local-composition mode. No npm installation required.

1. Start with the built-in example or upload 4–12 JPG, PNG or WebP files.
2. Choose a theme, center title, palette, and depth.
3. Click any thumbnail to refine its foreground outline. Automatic extraction is conservative; complicated subjects benefit from corrections.
4. Generate and download the 2400 × 3200 transparent-free PNG.

## Features

| Feature | Local studio | Optional AI backend |
|---|---|---|
| Multi-photo import, visual feature analysis | ✓ | ✓ |
| Adaptive 4–12 photo Bento composition | ✓ | ✓ |
| Editable outline & 2.5D pop-out | ✓ | ✓ |
| Theme-driven collectible with sample cat | ✓ | ✓ |
| Photo-specific theme/subject reasoning | — | Configured vision model |
| Original personalized collectible | — | Configured image model |
| High-resolution poster export | ✓ | ✓ |
| User data sent to third-party API | No | Explicit opt-in |

## Architecture

```mermaid
flowchart TD
 A[4–12 local photos] --> B[Visual feature analysis and conservative mask estimate]
 B --> C[Exact min-cost slot assignment]
 B --> D[Editable foreground outlines]
 C --> E[Canvas composition]
 D --> E
 F[Theme, palette, title] --> E
 A -. explicit consent .-> G[Optional local vision API adapter]
 G --> C
 G --> D
 G --> H[Optional image API: custom central toy]
 H --> E
 F --> H
 E --> I[2400 × 3200 PNG]
```

The original image is the base layer; no full-scene regeneration. See [architecture](docs/architecture.md), [AI setup](docs/ai.md), [skill](skill/SKILL.md), and [简体中文](README.zh-CN.md) and [日本語](README.ja.md).

## Privacy and transparency

The public guide never receives photos or calls an AI model. The local studio static mode never sends the user's original photos to a server. It keeps them in memory, does not store identifiers or EXIF metadata, and emits a new PNG through Canvas. Optional AI mode is explicitly opt-in; it sends resized images to the configured provider, which may have its own data retention terms. Do not publish source photos without permission.

## Development

```sh
npm test
python -m unittest discover -s tests -p 'test_*.py'
```

For browser smoke coverage, install Playwright and Chromium, run `python serve.py` in another terminal, then `python tests/smoke.py`. Tests cover the 4–12 layout sizes, feature calculations, mask fallback, API validation, and the local UI interaction path.

## Roadmap

- Higher-quality open-source foreground segmentation and soft alpha mattes.
- Expanded interchangeable character and frame materials.
- Model output quality evaluation against source appearance.
- Improve static studio accessibility and extend localization.

MIT license for source code. The demo artwork is generated for this project; see [asset notes](assets/README.md).

Created by **Zeyu Xiang**. Contributions welcome.
