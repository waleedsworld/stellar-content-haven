# Hero A/B Variants

The landing hero on the home page (`/`) supports a URL-toggled A/B test so
different headline / layout / CTA treatments can be compared without a rebuild
or a feature-flag service.

## How to switch

| URL | Variant | What renders |
| --- | --- | --- |
| `/` | **A** (control) | Original centered hero — "Digital Software Planet" |
| `/?variant=b` | **B** (experiment) | Split, left-aligned hero — "Sharper insight…" |
| `/?variant=<anything-else>` | **A** | Any unrecognized value falls back to the control |

The lookup is case-insensitive, so `?variant=B` and `?variant=b` are equivalent.

## The two treatments

**Variant A (control)** — centered column, medium-weight display headline, two
pill buttons ("Latest Articles" / "About techrealm.pk"). Subtle top-left
gradient wash. This is the untouched original design.

**Variant B (experiment)** — a two-column split on desktop:

- Left: an eyebrow badge ("Fresh writing on modern software"), a benefit-led
  headline ("Sharper insight for the people who build software."), supporting
  copy, and a different CTA pair — a solid **"Start reading"** button with an
  arrow plus a ghost **"Browse recent"** link.
- Right: a 2×2 grid of decorative stat cards.
- Distinct background (tri-color gradient + a blurred accent orb) and a bottom
  border to separate it from the content below.

Both CTAs still anchor into the existing `#featured` / `#recent` sections, so no
routing or content changes are required.

## Implementation

- `src/hooks/use-variant.ts` — `useVariant()` reads `?variant=` from the router
  location and returns `'a' | 'b'` (defaulting to `'a'`).
- `src/components/hero/HeroSection.tsx` — contains both `HeroVariantA` and
  `HeroVariantB` and picks one based on `useVariant()`. Each rendered `<section>`
  carries a `data-hero-variant` attribute (`"a"` / `"b"`) for analytics or tests.
- `src/pages/Index.tsx` — the inline hero block was replaced with a single
  `<HeroSection />` (the only edit to a shared file).

## Verifying locally

```bash
npm install
npm run dev            # serves on 8080 (or the next free port)
# open http://localhost:8080/            -> variant A
# open http://localhost:8080/?variant=b  -> variant B
```

The `data-hero-variant` attribute makes automated checks trivial, e.g. asserting
`document.querySelector('[data-hero-variant]').dataset.heroVariant === 'b'`.
