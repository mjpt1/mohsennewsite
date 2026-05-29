# mahsen81.ir — Technical Documentation

## Architecture Overview

```
src/
├── app/
│   ├── layout.tsx        # Root layout (metadata, fonts)
│   ├── page.tsx          # Single-page composition
│   └── globals.css       # Design tokens, utilities, animations
├── components/
│   ├── Navbar.tsx        # Fixed navbar with scroll blur + mobile menu
│   ├── HeroSection.tsx   # 400vh scroll-scrubbed video + mobile canvas
│   ├── ServicesSection.tsx
│   ├── ProjectsSection.tsx
│   ├── TechStackSection.tsx
│   ├── ContactSection.tsx
│   └── Footer.tsx
│   └── ParticleBackground.tsx  # Ambient canvas particle system
└── hooks/
    └── useDevice.ts      # Mobile/iOS detection hook
```

## Quick Start

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # Production build
npm start            # Serve production build
```

## Required Public Assets

Place these in `/public/`:

| File | Description |
|------|-------------|
| `mahsenlogo.jpg` | Brand logo (square, min 80×80px) |
| `hero.mp4` | Scroll-scrubbed hero video (1920×1080, H.264) |
| `frames/frame_001.jpg` … `frame_060.jpg` | Mobile image sequence (390×844px JPEG, ~20KB each) |

### Generating the Mobile Frame Sequence

Extract 60 evenly-spaced frames from `hero.mp4` with FFmpeg:

```bash
ffmpeg -i public/hero.mp4 \
  -vf "fps=60/$(ffprobe -v quiet -select_streams v:0 -show_entries stream=duration -of default=noprint_wrappers=1:nokey=1 public/hero.mp4 | xargs printf '%.0f'),scale=390:844:force_original_aspect_ratio=decrease,pad=390:844:(ow-iw)/2:(oh-ih)/2" \
  -frames:v 60 \
  -q:v 4 \
  public/frames/frame_%03d.jpg
```

Or a simpler one-liner (uniform extraction):
```bash
mkdir -p public/frames
ffmpeg -i public/hero.mp4 -vf "select=not(mod(n\,trunc(duration*25/60))),scale=390:844,setpts=N/FRAME_RATE/TB" -vsync vfr -q:v 5 public/frames/frame_%03d.jpg
```

## Design System

| Token | Value | Usage |
|-------|-------|-------|
| `--bg` | `#1A202C` | Page background |
| `--accent` | `#00BFFF` | Electric blue — CTAs, borders, glows |
| `--highlight` | `#00FF7F` | Neon green — secondary accent |
| `--text-primary` | `#E2E8F0` | Body text |
| `--text-muted` | `#718096` | Captions, labels |

Fonts loaded via Google Fonts: **Poppins** (headlines), **Fira Code** (monospace/tech), **Inter** (body).

## Hero Scroll Mechanic

The hero occupies `400vh`. A sticky inner container stays in view while the outer section scrolls. Scroll progress `(0–1)` is computed from the section's `getBoundingClientRect()` and mapped to:

- **Desktop**: `video.currentTime = progress × video.duration` (rAF-throttled, ±16ms tolerance)
- **Mobile/iOS**: Canvas draws the corresponding frame from a 60-frame JPEG sequence using a lightweight buffer strategy (no `<video>` element, no autoplay issues)

Text overlays fade in/out at defined progress windows using `framer-motion`'s `AnimatePresence`.

## Performance Notes

- Particle canvas is `position: fixed` with `pointer-events: none` — no layout impact
- All section animations use `useInView` with `once: true` (no repeated triggers)
- Video is `preload="auto"` and never plays — only `currentTime` is scrubbed
- Mobile canvas gracefully falls back to a procedural grid gradient if frames aren't present

## Deployment (Vercel)

```bash
vercel --prod
```

Set `NEXT_PUBLIC_SITE_URL=https://mahsen81.ir` in Vercel environment variables.

For the video asset, consider using Vercel's Edge Network or a CDN (Cloudflare R2 / AWS CloudFront) for `hero.mp4` — large video files should not be committed to Git.

## Customising Content

All service cards, project data, and tech stack items live as typed constant arrays at the top of their respective component files — no CMS required. Edit directly and rebuild.
