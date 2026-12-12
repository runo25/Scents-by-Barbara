# RULES.md — Scents by Barbara Engineering, Product & Brand Governance

> **Scope:** Frontend flagship application for **Scents by Barbara** (`scentsbybarbara.com`), architected cleanly for immediate live-feeling client-side operation and drop-in future integration with Node.js + Supabase + Stripe.

---

## 1. Strict Authenticity & Copy Rules

1. **Zero Placeholder Language:** Never include *"demo"*, *"mock"*, *"dummy"*, *"placeholder"*, *"test"*, *"test mode"*, *"coming soon"*, or *"lorem ipsum"* anywhere in visible UI text, ARIA labels, HTML metadata, image alt text, reviews, or order confirmations.
2. **Perfumery Vocabulary:** Refer to complimentary miniature testers as **Complimentary 2ml Vials** or **Discovery Vials** (avoiding the word *"sample"* in UI copy). Use authentic olfactory terminology (*Extrait de Parfum*, *maceration*, *sillage*, *drydown*, *heart accord*, *flacon*, *coffret*).
3. **Brand Canon:**
   - Brand Name: **Scents by Barbara**
   - Domain: `scentsbybarbara.com`
   - Concierge Email: `concierge@scentsbybarbara.com`
   - Founder & Curator: **Barbara A. Amato**
   - Studio Mascot: **Barnaby** (featured with warmth in Our Story)
4. **No Dead Links or Inert Controls:** Every link in the header, footer, cards, breadcrumbs, search overlay, wishlist, and checkout must resolve to a real route or interactive drawer/action.

---

## 2. Technical Architecture & Backend-Ready Separation

### Stack
- **Build & Runtime:** Vite + React 19 + TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 synced with CSS custom properties in `src/index.css`
- **Routing:** `react-router-dom` with semantic SPA routes:
  - `/` — Editorial Home
  - `/shop` — Filterable Collection (URL query param synced: `category`, `family`, `concentration`, `sort`, `q`)
  - `/product/:slug` — Fragrance Detail Page
  - `/scent-finder` — 4-Step Interactive Scent Finder
  - `/our-story` — Founder & Maison Story
  - `/journal` & `/journal/:slug` — Fragrance Journal & Long-Form Essays
  - `/wishlist` — Saved Fragrances
  - `/checkout` — Multi-Step Checkout & Order Confirmation

### Folder Structure
```text
public/
  images/                 # Locally generated high-resolution luxury photography
src/
  types/                  # Domain models (Fragrance, CartItem, Order, Review, JournalArticle)
  data/                   # Curated catalog (fragrances.ts) & editorial essays (journal.ts)
  services/               # Async Promise-based service boundary (localStorage-backed now;
                          # swap to Supabase/Stripe API calls later without touching UI)
  context/                # React StoreContext (bag, wishlist, search overlay, toasts)
  components/
    ui/                   # Primitives: Button, Badge, Drawer, Modal, Accordion, SectionHeader, Toast
    layout/               # AnnouncementBar, Header, MobileNavDrawer, Footer, SearchOverlay
    shop/                 # ProductCard, QuickViewDrawer, FragrancePyramid, SillageMeter
    cart/                 # BagDrawer (with complimentary 2ml vial selector & shipping bar)
  pages/                  # Route-level page components
```

### Service Abstraction & `localStorage` Schema
All persistence lives inside `src/services/` behind typed async functions returning `Promise<T>`. Namespaced storage keys:
- `sbb_bag_v1` — Cart items (slug, sizeId, quantity, engravingText, giftNote) + selected complimentary 2ml vials
- `sbb_wishlist_v1` — Array of saved fragrance slugs
- `sbb_reviews_v1` — User-submitted reviews merged with curated impressions
- `sbb_orders_v1` — Completed orders (order number `#SBB-XXXX`, itemized receipt, shipping, engraving, vials, timestamp)
- `sbb_newsletter_v1` — Subscribed newsletter email record

No real card numbers are ever persisted to `localStorage` or sent over the network—only the masked last 4 digits and card brand label are kept on the local receipt object.

---

## 3. Imagery & Asset Rules

1. **Local Curated Assets Only:** Every hero banner, fragrance flacon, ingredient mood tile, and atelier photograph must be custom-generated and served locally from `/images/<filename>`. Never reference external stock URLs or broken placeholders.
2. **Framing & Performance:**
   - Hero image uses `fetchPriority="high"` and `loading="eager"` for optimal LCP.
   - Off-screen product and editorial images use `loading="lazy"` and `decoding="async"`.
   - Every image container specifies an explicit aspect ratio (`aspect-[3/4]`, `aspect-[4/5]`, `aspect-[4/3]`, `aspect-[16/9]`) and `object-cover` to guarantee zero Cumulative Layout Shift (CLS) and zero stretching.

---

## 4. Accessibility, Forms & Modern Web Standards

1. **Overlays & Drawers:**
   - Accessible dialog semantics (`role="dialog"`, `aria-modal="true"`, labelled headings), backdrop light-dismiss, `Escape` key dismissal, background scroll lock while open, and focus restoration upon close.
2. **Accordions:**
   - Use native semantic `<details>` / `<summary>` disclosure elements where appropriate so content remains keyboard-accessible, searchable via native browser Find-in-Page, and resilient without brittle ARIA hacks.
3. **Forms & Checkout Validation:**
   - Use proper HTML `autocomplete` tokens (`given-name`, `family-name`, `email`, `tel`, `street-address`, `address-level2`, `address-level1`, `postal-code`, `country`, `cc-name`, `cc-number`, `cc-exp`, `cc-csc`).
   - Show validation errors only after field interaction (blur) or submit—never on initial render or prematurely while typing.
4. **Keyboard & Contrast:**
   - Visible `2px` focus-visible rings (`#8C6D32`) on all interactive elements.
   - All text meets WCAG AA contrast (`>= 4.5:1` body, `>= 3:1` large display).
   - Respect `prefers-reduced-motion`.

---

## 5. Quality Assurance Gate (Required Before Completion)

- `npx tsc --noEmit` and `npm run build` succeed with zero errors.
- Visual inspection across Desktop (`1440px`), Tablet (`768px`), and Mobile (`390px`) shows zero horizontal overflow, zero broken images, and cohesive editorial polish.
- Full functional walkthrough of Home, Shop filters, `Cmd/Ctrl+K` Search, Product Detail (engraving + review submission), Scent Finder, Our Story, Journal articles, Wishlist, Bag Drawer (with complimentary 2ml vials), and Checkout Confirmation.
- Text audit confirms zero forbidden placeholder terms across rendered pages.
