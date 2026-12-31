# Architecture

## Local dataflow
Photo pixels → 72×72 raster feature analysis (luminance, upper sky fraction, contrast density, aspect ratio) → exact bitmask dynamic programming assignment, O(n²2ⁿ) upper bound at n≤12 → frame base/photo clipping → foreground polygon projected outside border → center art + typography → PNG.

Each frame has its own coordinates, rounded shadowed backing, inset photograph and optional lifted subject. The 4–12 templates preserve a larger center box and heavier bottom. The initial heuristic selects a connected region around a contrast seed and abstains when uncertain; its angular hull is approximate, not learned segmentation. Manual normalized polygons override that estimate. Demo masks are curated.

The central showcase uses a reusable original generated toy and theme-specific decorations. With AI enabled, the provider may return a custom theme, visual weights, outlines, and prompt for generation of an independent character. The photographs themselves are never passed to the image generator in this implementation; only the model-produced character description is sent. It does not synthesize missing portions of the photographs.

## Modules
- index.html / style.css: responsive bilingual studio and edit dialog
- engine.js: pure deterministic feature and layout functions
- app.js: local image lifecycle, Canvas composition, UI, optional opt-in AI call
- serve.py: localhost static server plus optional OpenAI-compatible JSON adapter
- skill/SKILL.md: model-agnostic design reasoning instructions
- assets/: generated non-personal sample assets

## Constraints
No account, no cloud persistence, 4–12 images, 35 MiB maximum per image, JPEG/PNG/WebP. Export is 2400×3200 and does not preserve original EXIF. User images never belong in public commits. For more complex extraction, improve the mask locally or configure a model. The demo is a deterministic prototype rather than a claim of perfect automatic segmentation.
