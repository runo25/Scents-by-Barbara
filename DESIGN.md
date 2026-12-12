# DESIGN.md — Scents by Barbara Design System

> **Brand:** Scents by Barbara (`scentsbybarbara.com`)  
> **Founder & Curatorial Director:** Barbara A. Amato  
> **Aesthetic Direction:** Quiet Luxury Editorial Minimalism — inspired by heritage fragrance maisons (Byredo, Diptyque, Aesop, Maison Francis Kurkdjian).

---

## 1. Visual Philosophy & Atmosphere

The digital flagship for **Scents by Barbara** is designed like a sunlit Parisian-meets-Mediterranean apothecary gallery: unhurried, tactile, and restrained. Every surface privileges photography, typography, and generous negative space over decorative chrome.

- **Quiet Confidence:** Hierarchy is established through typographic scale, serif/sans contrast, warm tonal surface shifts, and razor-sharp `1px` hairlines—never heavy shadows or flashy UI widgets.
- **Tactile Materiality:** Surfaces echo travertine stone, raw alabaster linen, brushed champagne brass, and dark smoked glass.
- **Editorial Pacing:** Sections breathe with generous vertical rhythm (`72px–120px` desktop, `48px–72px` mobile), alternating full-bleed photography, asymmetrical editorial splits, and calm product grids.

---

## 2. Color Tokens & Contrast Guardrails

All colors are defined as CSS custom properties in `src/index.css` and mapped directly to Tailwind theme tokens.

| Token | Hex | Role |
|---|---|---|
| `--color-canvas` | `#FAF8F5` | Primary page canvas (Warm Alabaster / Linen Ivory) |
| `--color-surface` | `#F2EDE4` | Secondary cards, subtle callouts, product tile stages (Soft Limestone / Cashmere) |
| `--color-surface-elevated` | `#FFFFFF` | Drawers, modals, floating overlays, form surfaces (Pure Silk White) |
| `--color-ink` | `#1C1917` | Primary typography, headings, active controls (Deep Espresso Charcoal) |
| `--color-ink-muted` | `#6B645C` | Secondary body copy, captions, olfactory metadata (Warm Stone) |
| `--color-accent-gold` | `#B5924C` | Hairline accents, decorative icons, dark-surface highlights (Brushed Champagne Gold) |
| `--color-accent-bronze` | `#8C6D32` | Interactive text accents, active borders, light-surface links (Deep Burnished Bronze) |
| `--color-border` | `#E4DDD3` | `1px` structural hairlines, dividers, input borders (Subtle Sand) |
| `--color-success` | `#3D5A45` | Availability indicators, free shipping met, confirmation states (Muted Botanical Sage) |
| `--color-error` | `#9E473B` | Form validation feedback, destructive confirmations (Terracotta) |

### WCAG AA Contrast Guardrails
- `#1C1917` on `#FAF8F5` → **16.5:1** (AAA) — Primary body, headings, labels.
- `#6B645C` on `#FAF8F5` → **5.5:1** (AA) — Secondary metadata and captions.
- `#8C6D32` on `#FAF8F5` → **4.6:1** (AA) — Accent links, active state labels, and ratings on light surfaces.
- `#B5924C` (Champagne Gold) **must never** be used for small text on `#FAF8F5` or `#F2EDE4` (insufficient contrast). Reserve `#B5924C` strictly for decorative `1px` rules, icons paired with text, progress fill bars, or accents over `#1C1917` dark surfaces.

---

## 3. Typography System

### Font Families
- **Display & Editorial Serif:** `'Cormorant Garamond', Georgia, serif` (Weights: `300`, `400`, `500`, `600`; Normal + Italic)
- **UI & Body Sans:** `'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif` (Weights: `300`, `400`, `500`, `600`)

### Type Scale
| Role | Family | Desktop Size | Mobile Size | Line Height | Tracking | Style |
|---|---|---|---|---|---|---|
| Hero Display (`h1`) | Cormorant Garamond | `4.5rem` (72px) | `2.75rem` (44px) | `1.04` | `-0.02em` | Light/Regular, italic accents |
| Page Title | Cormorant Garamond | `3.25rem` (52px) | `2.25rem` (36px) | `1.08` | `-0.015em` | Regular |
| Section Heading (`h2`) | Cormorant Garamond | `2.5rem` (40px) | `1.875rem` (30px) | `1.14` | `-0.015em` | Regular |
| Product Card Title (`h3`) | Cormorant Garamond | `1.5rem` (24px) | `1.35rem` (22px) | `1.2` | `-0.01em` | Medium / Italic accent |
| Editorial Lead | Cormorant Garamond | `1.375rem` (22px) | `1.15rem` (18px) | `1.5` | `0` | Regular / Italic |
| Body Copy | Plus Jakarta Sans | `0.9375rem` (15px) | `0.9375rem` (15px) | `1.65` | `0.005em` | Regular (`400`) |
| UI Micro-Label / Eyebrow | Plus Jakarta Sans | `0.6875rem` (11px) | `0.6875rem` (11px) | `1.4` | `0.16em` | Uppercase, Medium (`500`) |
| Button Label | Plus Jakarta Sans | `0.75rem` (12px) | `0.75rem` (12px) | `1` | `0.15em` | Uppercase, Medium (`500`) |

---

## 4. Layout, Grid & Spacing Rhythm

- **Max Container Width:** `1360px` (`max-w-[1360px]`) with horizontal padding `20px` (mobile), `32px` (tablet), `48px` (desktop).
- **Editorial Reading Column:** `720px` max width for Journal essays and Our Story prose.
- **Responsive Breakpoints:**
  - Mobile: `< 768px` (1-column editorial stacks, 2-column compact or 1-column spacious product grid)
  - Tablet: `768px – 1199px` (2–3 column grids, split drawer overlays)
  - Desktop: `>= 1200px` (3–4 column collection grids, 12-column editorial splits)
- **Spacing Scale:** Built on an `8px` base unit (`8`, `16`, `24`, `32`, `48`, `64`, `96`, `128px`).

---

## 5. Framing, Hairlines & Elevation

- **Border Radius:** Strictly sharp `0px` for editorial imagery, drawers, modals, and primary cards; maximum `2px` (`rounded-[2px]`) for compact size pills and form inputs. Never use `rounded-xl` or `rounded-2xl` cards.
- **Borders:** `1px solid #E4DDD3` for section dividers, table rows, accordion borders, and inactive size selectors. Active borders switch to `#1C1917` or `#8C6D32`.
- **Elevation:** Flat surface contrast (`#FAF8F5` → `#F2EDE4` → `#FFFFFF`) replaces drop shadows. Only floating drawers and modals use a subtle ambient shadow (`0 24px 60px rgba(28, 25, 23, 0.14)`) combined with a `rgba(28, 25, 23, 0.42)` backdrop scrim.

---

## 6. Component Specifications

### Buttons
- **Primary (`solid`):** Background `#1C1917`, text `#FAF8F5`, uppercase `12px`, `0.15em` tracking, padding `15px 28px`. Hover transitions smoothly (`300ms`) to `#322C28` (or `#8C6D32` for accent CTAs).
- **Secondary (`outline`):** Transparent background, `1px solid #1C1917`, text `#1C1917`. Hover fills `#1C1917` with `#FAF8F5` text.
- **Quiet / Ghost (`ghost`):** Text `#1C1917` or `#8C6D32` with animated `1px` bottom underline (`scaleX` reveal from left on hover).

### Size Selector Pills (`30ml`, `50ml`, `100ml`, `Discovery Set`)
- Crisp rectangular selector cells (`min-w-[64px]`, `1px solid #E4DDD3`, `2px` radius).
- Active state: `border-[#1C1917] bg-[#1C1917] text-[#FAF8F5]`. Hover on inactive: `border-[#8C6D32]`.

### Olfactory Data Visualizations (Fragrance Pyramid & Presence Scales)
- **Fragrance Pyramid:** Refined 3-tier typographic architecture (*Top Notes · Opening*, *Heart Notes · Core*, *Base Notes · Drydown*) separated by `1px` sand hairlines with subtle graduated horizontal proportion bars (narrower opening → broader lingering base) in `#B5924C` and `#1C1917`.
- **Sillage & Longevity Meters:** Five crisp `2px` tall hairline segments (`#E4DDD3` inactive, `#8C6D32` active) paired with plain-language perfumery descriptors (e.g., *Intimate to Moderate · 8–10 Hours*).

### Iconography
- `lucide-react` icons exclusively at `strokeWidth={1.25}` (`16px–20px`) to echo fine apothecary engraving.

### Motion & Reduced Motion
- Product card image hover: `transform: scale(1.03)` over `700ms cubic-bezier(0.22, 1, 0.36, 1)`.
- Drawers & modals: smooth `350ms cubic-bezier(0.22, 1, 0.36, 1)` translate/fade transitions.
- All transitions respect `@media (prefers-reduced-motion: reduce)`.

---

## 7. Photographic Art Direction

Every photograph across the storefront adheres to one cohesive studio language:
- **Lighting:** Warm late-afternoon natural window light casting soft architectural shadows.
- **Materials:** Honed travertine stone, warm limestone plinths, unbleached Belgian linen, raw botanicals, smoked/amber/clear heavy crystal apothecary glass.
- **Framing & Aspect Ratios:**
  - Hero Editorial: `16:9` landscape with calm left-third negative space for headline composition.
  - Product Flacons: `3:4` portrait, centered bottle with breathing room, `object-cover` framing.
  - Olfactory Ingredient Tiles: `4:5` portrait macro still-life.
  - Atelier / Founder Editorial: `4:3` landscape warm daylight documentary style.
- **Typography on Bottles:** Minimalist or unlabelled crystal/embossed surfaces so photography remains timeless and razor-crisp without garbled synthetic text.

---

## 8. Luxury Anti-Patterns (Strictly Forbidden)

- No SaaS gradients, glassmorphism pills, or neon highlights.
- No fake urgency copy ("Only 2 left in stock!", countdown clocks, "14 people viewing now").
- No pop-up discount spin-wheels or intrusive marketing overlays.
- No heavy drop shadows, `rounded-2xl` generic cards, or cluttered bright-red sale stickers.
