# Design

The visual system for Gavin Liu's portfolio. Strategy and voice live in
[PRODUCT.md](PRODUCT.md); this file governs how it looks. Tokens are the source
of truth in [tailwind.config.js](tailwind.config.js) and
[src/index.css](src/index.css); this document explains the intent behind them.

## Theme

Light and dark, toggleable, **light by default**. The mood is NewJeans Y2K —
soft, warm, friendly, a little playful — not sharp-technical. Light mode is a
warm near-white with a bright, cheerful NewJeans blue as the signature; dark
mode keeps the same blue identity on a cool near-black. The theme persists in
`localStorage` and is applied before first paint (inline script in
`index.html`) so there's no flash. Reference: the friendliness and blue-on-light
warmth of portfolios like mirandazheng.com, plus pixel/Y2K texture as a real UI
layer rather than a whole-page gimmick (anti-reference: the un-navigable Y2K of
a site that buries content under a game).

## Color

OKLCH throughout, driven by semantic CSS variables (`--bg`, `--ink`, `--blue`,
…) that swap under `:root` (light) and `.dark`. Tailwind colors map to those
variables via `oklch(var(--token) / <alpha-value>)`, so every component is
theme-agnostic. **Strategy: Committed** — the signature blue carries emphasis
(links, active nav, primary CTAs, focus, accents, pixel labels) in both themes.

### Palette

**Light** (default)

| Role | Var | OKLCH | ~sRGB | Contrast on bg |
|------|-----|-------|-------|----------------|
| Ground | `--bg` | `0.985 0.004 240` | `#f8fafd` | — |
| Elevated | `--bg-elevated` | `1 0 240` | `#ffffff` | — |
| Surface | `--surface` | `0.95 0.012 240` | `#e8f0f6` | — |
| Line | `--line` | `0.9 0.015 240` | `#d6e0e7` | — |
| Body ink | `--ink` | `0.3 0.02 245` | `#262f37` | 13:1 |
| Strong ink | `--ink-strong` | `0.2 0.02 250` | `#0f171f` | 17:1 |
| Muted | `--muted` | `0.48 0.03 245` | `#50606e` | 6.2:1 |
| Blue (accent) | `--blue` | `0.62 0.17 250` | `#1289e7` | decoration/large |
| Blue (text) | `--blue-ink` | `0.5 0.18 252` | `#0061c5` | 5.7:1 |
| Blue (button) | `--blue-btn` | `0.52 0.18 252` | `#0068cb` | 5.5:1 w/ white |

**Dark** — same structure, blue brightened to `0.8 0.13 245` (`#70c6ff`, 9.8:1);
ink/muted inverted; all roles clear AA (7.9–17:1). `--blue-contrast` is the text
color on the primary button (white in light, near-black in dark).

**Rules that bit us and are now enforced:** `--blue` at full chroma is only ~3.5:1
on light — it is **decoration / large-text only**. Text and buttons use
`--blue-ink` / `--blue-btn` (both AA). Powder blue is never used as text on a
surface (it fails light badly); tech chips use `--blue-ink` in the pixel face.
No meaning by color alone.

## Typography

Softer, rounder, friendlier — the NewJeans register, paired with a strong pixel
UI layer.

- **Display — Poppins** (`font-display`, 600–800). Rounded geometric sans for
  headings and the hero. Warm and approachable, not a sharp grotesque.
- **Body — Nunito Sans** (`font-sans`). Humanist, soft, very readable at length.
- **Pixel — Silkscreen** (`font-pixel`). The Y2K UI layer, used broadly:
  section lead-ins, nav wordmark, résumé button, availability pill, tech chips,
  timeline/stat accents, leadership roles, badges. Legibility is the ceiling —
  headings and body prose stay in Poppins/Nunito.

Fluid `clamp()` display steps capped at ~5rem. Body capped ~66ch.

## Layout

Single-page, `max-w-6xl` centered column. **Section order puts work first:**
Hero → Experience → About → Stack → Projects → Leadership → Contact, so a
recruiter sees the pitch and the proof before the personal story. The rule is
rhythm, not repetition — each section its own topology (asymmetric hero,
progression timeline, standalone about with a sticky photo, spec-sheet stack,
featured-project + grid, definition-list leadership, closing CTA panel). Pixel
rules and chunky checker strips add Y2K structure. Cards only where they're the
right affordance; never nested.

## Motion

Subtle throughout with one quiet hero entrance; blue glow for hover/focus.
Additive, never load-bearing — `useReveal` opts into the reveal only when it can
observe, so no-JS/headless renders stay visible. Ease-out exponential; no bounce.
`prefers-reduced-motion` collapses reveals to their end-state and disables smooth
scroll globally. Theme changes cross-fade background/text.

## Components (conventions)

- **Buttons.** Primary: `bg-blue-btn` + `text-blue-contrast`, glow on hover.
  Secondary: `border-line` + `text-ink`, blue border/glow on hover. All
  keyboard-focusable with the blue focus ring.
- **Résumé.** A plain "View résumé" link that opens the PDF in a new tab — no
  download-icon framing.
- **Theme toggle.** A `role="switch"` sun/moon button in the nav (desktop +
  mobile), persisted, no-flash.
- **BrandMark.** Real logo from `src/assets/logos/` when present, else a pixel
  monogram tile. Never a broken image.
- **Chips/labels.** Pixel face, `--blue-ink` on `--surface` — readable in both
  themes (fixes the earlier low-contrast chips).

## Accessibility

WCAG 2.1 AA baseline, AAA where feasible on contrast (see table) in **both**
themes. Keyboard operable, visible focus, semantic landmarks, alt text as voice,
reduced-motion alternatives, no meaning by color alone.
