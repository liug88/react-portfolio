# Design

The visual system for Gavin Liu's portfolio. Strategy and voice live in
[PRODUCT.md](PRODUCT.md); this file governs how it looks. Tokens are the source
of truth in [tailwind.config.js](tailwind.config.js) and
[src/index.css](src/index.css); this document explains the intent behind them.

## Theme

Dark, always. One physical scene fixes it: a recruiter opens this late at night
on a laptop — one of thirty tabs, tired eyes — and the dark screen with a cool
electric-blue glow reads as a well-built piece of software: calm, confident, not
a loud toy. The base is a deep near-black cooled toward blue (never gray, never
the purple of the template it replaces). The brand blue acts as the light source.

The reference mood is NewJeans' Y2K light-blue-and-white palette, translated to
dark so the blue reads as electric rather than pastel — sidestepping the
girly/unprofessional risk of that palette on white. Pixel/Y2K texture is a
seasoning (bitmap accent face, subtle dither), never the whole personality.
Anti-reference: the loud, un-navigable Y2K of a site that buries content under a
"game." Distinctive first, always legible.

## Color

OKLCH throughout, for a perceptually even ramp. **Strategy: Committed** — the
single signature blue carries the emphasis moments (~30–60% of visual weight:
hero highlight, links, active nav, focus, hover glow, primary CTA) against the
dark ground. Not Restrained (would blend into the sea of dark portfolios), not
Drenched (would tip into the overdone anti-reference).

### Palette

| Role | Token | OKLCH | sRGB | Use |
|------|-------|-------|------|-----|
| Ground | `bg` | `0.17 0.020 250` | `#091018` | Page background |
| Elevated | `bg-elevated` | `0.21 0.024 250` | `#101923` | Raised panels |
| Surface | `surface` | `0.25 0.028 250` | `#17232f` | Cards, chips |
| Line | `line` | `0.32 0.030 250` | `#273442` | Borders, dividers |
| Body ink | `ink` | `0.93 0.010 240` | `#e2e9ee` | Body text — 15.6:1 on bg |
| Strong ink | `ink-strong` | `0.98 0.008 240` | `#f4f9fd` | Headings — 18:1 on bg |
| Muted | `muted` | `0.72 0.020 245` | `#9ba6b1` | Secondary text — 7.7:1 on bg |
| **Signature** | `blue` | `0.82 0.130 240` | `#6dcfff` | Accent, links — 10.9:1 on bg |
| Bright | `blue-bright` | `0.86 0.140 235` | `#66dfff` | Focus rings, hover peaks |
| Powder | `blue-powder` | `0.88 0.060 240` | `#b4defc` | Soft accent, pixel labels |
| Deep | `blue-deep` | `0.62 0.150 250` | `#2f8adc` | Ambient aurora, deep fills |

Surfaces are tinted toward the brand hue (250), never neutral gray — a washed-out
gray on a colored ground is a tell. The primary CTA is a blue fill with `bg`-dark
text (≈11:1). No color carries meaning alone; icons/text always accompany it.

### Contrast

Every text and accent role clears **WCAG AA** on `bg` with wide margin (body ≥7.7,
most ≥10). This is a deliberate correction of the prior design, whose muted grays
and `purple-800`-on-`neutral-900` chips failed badly. Target is AA baseline,
reaching AAA on body/heading contrast.

## Typography

Three faces, three roles, paired on a contrast axis (expressive grotesque +
engineered neutral sans + bitmap accent). Deliberately avoids the reflex-reject
faces (Inter, DM Sans, Space Grotesk).

- **Display — Bricolage Grotesque** (`font-display`). Contemporary grotesque with
  character; headings h1–h3. Variable optical sizing. Letter-spacing floor
  −0.04em; display steps sit at −0.02 to −0.03em. `text-wrap: balance`.
- **Body/UI — Geist** (`font-sans`). Vercel's engineered sans — clean, technical,
  "software-grade." All body, labels, nav, buttons. `text-wrap: pretty` on prose.
- **Pixel accent — Silkscreen** (`font-pixel`). Bitmap face for the Y2K seasoning
  only: micro-labels, section markers, logotype touches. Never body copy, never
  all-caps paragraphs. Used sparingly by design.

### Scale

Fluid `clamp()` display steps, ≥1.25 ratio, capped at ~5.5rem (under the 6rem
display ceiling): `display-xl` (hero), `display-lg` (section headings),
`display-md` (subsection). Body line-length capped at ~68ch (`max-w-prose`).
Line-height gets +0.05 on dark for light-on-dark breathing room.

## Layout

Single-page, `max-w-6xl` centered column with fluid `px-6 → px-8` gutters. The
governing rule is **rhythm, not repetition**: the prior design was seven
identical centered blocks with one identical slide-in. Here each section earns
its own topology — asymmetric hero, a progression-shaped experience timeline,
projects with room to breathe, a distinct leadership band. Spacing varies for
cadence (tight groupings vs. generous section breaks). Hairline dividers use the
brand hue at low alpha, not neutral borders.

Cards only where they're the right affordance (project entries, skill groups);
never nested. Responsive grids use `repeat(auto-fit, minmax(...))` where a grid
is warranted; flex-wrap for 1D.

## Motion

Subtle throughout, with one quiet hero entrance on load — no single spectacle.
Principles:

- **Additive, never load-bearing.** Content renders visible by default;
  `useReveal` ([src/hooks/useReveal.js](src/hooks/useReveal.js)) opts into the
  hidden→shown transition only when it can observe intersection. Headless/no-JS
  renders keep the visible default, so nothing ships blank.
- **Reveals vary by section**, fitting what they reveal — never one uniform
  entrance cloned everywhere (the prior design's tell).
- **Ease-out exponential** curves (`out-expo`, `out-quint`); no bounce, no
  elastic.
- **Reduced motion is honored globally** — `prefers-reduced-motion` collapses
  every reveal to its end-state instantly and disables smooth scroll.
- Blue **glow** (shadow tokens) is a first-class motion/emphasis material for
  hover and focus — the signature as a light source.

## Components (conventions)

- **Buttons/CTAs.** Primary: `blue` fill, `bg` text, glow on hover. Secondary:
  `line` border, `ink` text, blue border + glow on hover. All keyboard-focusable
  with the bright-blue focus ring.
- **Logo/brand marks.** A shared mark component renders a real logo when present
  in `src/assets/logos/`, else a designed monogram (initials in the pixel face on
  a surface tile). Missing logos degrade to intentional lettermarks, never broken
  images.
- **Chips/tags** (tech, skills). `surface` bg, `ink`/`powder` text — replacing the
  failed low-contrast purple chips. Readable, quiet.
- **Focus.** Global `:focus-visible` = 2px bright-blue outline, 3px offset. A skip
  link precedes the nav.

## Accessibility

WCAG 2.1 AA baseline, AAA where feasible on contrast (see table). Full keyboard
operability with visible focus, semantic landmarks (`main`, `nav`, `section`),
meaningful alt text as voice, `prefers-reduced-motion` alternatives everywhere,
and no meaning conveyed by color alone.
