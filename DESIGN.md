---
name: gepetojj.com
description: CTO portfolio — ember and graphite fields, giant regular-weight grotesk, one line (the laço) tying the page together
tokens: src/styles/tokens.css
colors:
  paper: "oklch(16.5% 0.009 55)"
  paper-2: "oklch(20.5% 0.01 55)"
  paper-3: "oklch(24.5% 0.011 55)"
  paper-sunk: "oklch(13.5% 0.008 55)"
  ink: "oklch(94.5% 0.008 80)"
  ink-2: "oklch(79% 0.008 70)"
  muted: "oklch(68% 0.008 70)"
  rule: "oklch(29% 0.01 55)"
  accent: "oklch(70% 0.19 42)"
  accent-ink: "oklch(18% 0.03 40)"
  field-ink: "oklch(16.5% 0.009 55)"
  field: "oklch(70% 0.19 42)"
typography:
  display: "Schibsted Grotesk 400 (the hero name 500), tracking -0.03em"
  body: "Schibsted Grotesk 400, 16px, line-height 1.6"
  outlier: "JetBrains Mono 500, one role: code and handles (the wordmark gepetojj, repo names)"
scale: "Hallmark scale in tokens.css (--text-display … --text-sm, --space-3xs … --space-4xl)"
radius: "card 12px, controls 10px, tags pill"
---

# Design System: gepetojj.com

Project pages on subdomains (`project.gepetojj.com`) follow [docs/ecossistema.md](docs/ecossistema.md),
which says what to carry over from here and what stays.

## North star: "O laço"

One line ties the person, the work and the mark. It is the stroke of the logo: it lassoes the
portrait in the hero, weaves behind the captures, loops beside the story and ends in the stem of
the J and the P, where the mark ties itself. Around it: two grounds (ember and graphite), type set
very large at regular weight, real captures and few words.

References studied: aryan.am (scale, flat colour, silence) and deckerj.com (the portrait and the
work acting out the message). We took the methods and none of the look.

The page is built and checked with the Hallmark skill (`/hallmark redesign`). The stamp at the top
of `src/styles/portfolio.css` records every decision, waiver and dropped item. Run
`node ~/.claude/skills/hallmark/scripts/sloplint.mjs src/styles/portfolio.css --render --url http://localhost:4321/`
before shipping a change.

## The mark ("laço")

The J and the P share one stem: the P's bowl opens top right, the curve runs through the
middle of the stem and becomes the J's hook bottom left, closing back on the stem. Where the
curve crosses the stem, the old mark's hourglass idea survives as the waist, and an ember grain
sits there.

- Source: `src/assets/brand/mark.svg` (viewBox `12 2 42 60`, stroke 6 on a 64 grid, grain r 3.4).
- In the nav it is inline, stroke `currentColor` (ink) and the grain `--color-accent`.
- `public/favicon.svg` switches the stroke for light and dark tabs; `public/favicon.ico`
  (16/32/48) and `public/apple-touch-icon.png` sit on the graphite tile and are rebuilt with
  `node scripts/build-icons.mjs`.
- `public/og-image.png` (1200×630): the hero in one frame (name, one-ink portrait, laço, mark and
  domain on ember). It serves the three languages, so it carries no sentence. Rebuild it with
  `node scripts/build-og.mjs`.
- Never recolour the stroke ember; the grain is the only ember in the mark.

## The laço (`src/scripts/thread.ts`)

- One cream stroke (`--color-ink`), 8 to 22px, with the mark's grain at the tip: ember on graphite,
  graphite on ember. Drawn by the scroll; the tip sits at 70% of the screen.
- At the close the line itself draws the mark in one stroke, scrubbed by the scroll: stem, hook of the
  J, waist, bowl of the P, back to the stem. Then a spring drops the grain to the waist and swells
  the stroke to the mark's weight; scrolling up loosens the knot first, then undraws it.
- The path is built from the real boxes marked `data-thread` (portrait, shot, index, statement,
  prose, band, band-head, stack, oss, mark) and rebuilt on every layout change. When a section
  moves, edit `route()`. The line may pass behind captures and never behind text: every section
  leaves it a free column on desktop, and on phones it runs in the gutter.
- Layers inside `.page`: grounds, back line (0), content (1), portrait (2), front line (3), hero
  copy (4). Do not give `.hero` or `.stage` a z-index, transform or opacity, or the lasso flattens.
- Reduced motion: drawn whole, still. No script: no line, and the closing mark shows complete.

## The page (job: hire)

1. **Hero, ember.** The name across the container, the portrait printed in one ink standing in
   front of it, one sentence, two actions. The print is a halftone on water
   (`src/scripts/portrait-waves.ts`, WebGL2 + ogl, on demand): around the pointer the
   photograph opens in colour through the same screen of dots, and closes back to ink behind it. `scripts/dither-portrait.mjs` makes the fallback and LCP image.
2. **Work.** Three captures on eight columns, alternating sides, caption at the foot of the free
   four; the line bows through the gaps.
3. **Index.** Every product as a large row that opens in place; on hover one leads, the rest dim.
4. **About.** The statement at poster size, prose and four figures on the right, the loop on the left.
5. **How I work, ember.** Four habits, two by two.
6. **Stack.** A table on ten columns.
7. **Open source.** Rows on nine columns.
8. **Close.** The question, the email, and the mark tied by the line.

## The blog

One reading column (4 to 12) on the same grid, graphite only, styled in `src/styles/blog.css`. The laço stays
on the portfolio: each post brings its own interactive piece, and the footer carries the still mark. The
three newest posts sit under Open source, in the column the line already leaves free. Share images are built
from the title by `src/lib/blog/og.ts`. How to prepare a post: [docs/blog.md](docs/blog.md).

## Rules

- Every colour and face through `tokens.css`; spacing through `--space-*`.
- Two ember fields only (hero, How I work). Elsewhere ember is the grain, focus, link underlines
  and the primary control on graphite; on ember the primary control is ink.
- `--text-name` is set per container width so the name fills it; `--text-poster` for section heads.
- Labels, captions, table heads and nav links in the body face, sentence case, untracked. No
  eyebrows, no middle-dot meta strings, no status dots.
- Screenshots sit in `data-slot` frames with an inset outline. Never a drawn browser bar.
- Motion: the line, the portrait water, one reveal, the figures' count. Nothing else. All of it off
  under `prefers-reduced-motion`.
- About 80 words per screen.
