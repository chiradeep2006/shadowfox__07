# Design System — Sakthi Dental Clinic

**System Name:** *Architectural Sanctuary*  
**Implementation:** Tailwind CSS v4 `@theme` tokens (`src/index.css`)  

---

## 1. Colour Palette

### Surfaces
| Token | Hex | Usage |
| --- | --- | --- |
| `--color-canvas` | `#FAF9FC` | Primary page background (Porcelain Alabaster) |
| `--color-surface` | `#FFFFFF` | Cards, form containers, elevated panels |
| `--color-lavender-mist` | `#F1ECF8` | Alternating bands, assurance section, amenities |
| `--color-lavender-soft` | `#E7DFF3` | Subtle ambient washes |
| `--color-ice-tint` | `#EDF3FA` | Preventive / diagnostic accents |
| `--color-blush-tint` | `#FAF0F3` | Women, pediatric & emergency warmth |
| `--color-plum-dark` | `#191326` | Conversion CTA band & footer |

### Typography / Ink
| Token | Hex | Contrast Note |
| --- | --- | --- |
| `--color-ink` | `#1D1829` | Primary headings & labels (>15:1 on `#FAF9FC`) |
| `--color-ink-muted` | `#514A63` | Body copy (>7.8:1 on `#FAF9FC`) |
| `--color-ink-subtle` | `#6E6682` | Captions, metadata & index tags (>5:1 on `#FFFFFF`) |
| `--color-ink-on-dark` | `#F7F5FB` | Primary text on `#191326` |
| `--color-ink-on-dark-muted` | `#CBC3DC` | Secondary text on `#191326` |

### Brand & Semantic Accents
| Token | Hex | Role |
| --- | --- | --- |
| `--color-primary` | `#4F3D85` | Royal Iris — primary buttons, active states, focus rings |
| `--color-primary-hover` | `#3C2C6B` | Hover state for primary CTAs |
| `--color-accent-blue` | `#2D66A3` | Clinical Cerulean — trust, map links, specialist tags |
| `--color-accent-rose` | `#C45B7A` | Lotus Rose — Submit CTA, emergency cues, warm italic accent |
| `--color-sage` | `#2B7A69` | Eucalyptus — open status, safety confirmations, checkmarks |
| `--color-amber-note` | `#9C6615` | Illustrative pricing notice icon & border |
| `--color-amber-soft` | `#FDF5E6` | Illustrative pricing disclaimer background |

### Borders & Hairlines
| Token | Hex | Usage |
| --- | --- | --- |
| `--color-line` | `#E2DAEE` | Default subtle card & section dividers |
| `--color-line-strong` | `#CFC3E2` | Secondary buttons & hover borders |

---

## 2. Typography Scale

| Role | Font Family | Weight / Style | Fluid Size | Line Height |
| --- | --- | --- | --- | --- |
| Hero H1 | `Fraunces` | 500 (italic 400 accent) | `clamp(2.45rem, 5.2vw, 4.65rem)` | `1.06` |
| Page H1 | `Fraunces` | 500 | `clamp(2.35rem, 4.6vw, 4rem)` | `1.06–1.08` |
| Section H2 | `Fraunces` | 500 | `clamp(1.8rem, 3.6vw, 3.15rem)` | `1.1–1.15` |
| Card H3 | `Fraunces` | 500 | `1.25rem – 1.6rem` | `1.25` |
| Body Lead | `Plus Jakarta Sans` | 400 | `1.06rem – 1.15rem` | `1.7` |
| Body Standard | `Plus Jakarta Sans` | 400 | `0.92rem – 1rem` | `1.68 – 1.8` |
| Eyebrow / Index | `JetBrains Mono` | 500, uppercase | `0.65rem – 0.72rem` | Tracking `0.14–0.18em` |

---

## 3. Grid & Spacing System

- **Container:** `max-w-[1320px]`, fluid horizontal padding `px-5 sm:px-8 xl:px-12`.
- **Grid:** 12-column responsive CSS grid (`grid-cols-1 md:grid-cols-2 lg:grid-cols-12`) with `gap-5` to `gap-14`.
- **Vertical Rhythm:** `py-16 lg:py-22` (compact bands), `py-20 lg:py-28` (editorial showcase bands).
- **Safe Reading Measure:** Max `60–70ch` for paragraphs and FAQ/Privacy prose (`max-w-[1000px]` for FAQs and Privacy pages).

---

## 4. Radii, Elevation & Borders

- **Sculpted Arch Hero Frame:** `rounded-[14rem_14rem_2rem_2rem]`
- **Editorial Containers / Feature Cards:** `rounded-[1.75rem]` to `rounded-[2.2rem]`
- **Buttons & Filter Pills:** `rounded-full`
- **Inputs & Icon Tiles:** `rounded-2xl` / `rounded-xl`
- **Elevation Tokens:** Soft tinted plum shadows (`rgba(45, 31, 84, 0.08–0.22)`) rather than muddy gray drop shadows.

---

## 5. Component Inventory

| Component | File | Purpose |
| --- | --- | --- |
| `ClinicLogo` | `src/components/ClinicLogo.jsx` | Custom minimalist lotus-smile geometric SVG monogram + wordmark |
| `CustomCursor` | `src/components/CustomCursor.jsx` | Desktop-only spring cursor with contextual hover label pills |
| `MagneticButton` | `src/components/MotionPrimitives.jsx` | Magnetic CTA pill (5 variants, 3 sizes, 42–54px height) |
| `EditorialReveal` | `src/components/MotionPrimitives.jsx` | Scroll-triggered gentle reveal (`amount: "some"`) |
| `SectionEyebrow` | `src/components/MotionPrimitives.jsx` | Numbered mono section tag + hairline rule |
| `Header` | `src/components/Header.jsx` | Sticky translucent header, desktop trust bar, animated underlines, mobile drawer |
| `Footer` | `src/components/Footer.jsx` | Nocturne Plum footer with links, treatments, Hosur contact info, social placeholders |
| `ContactFormCard` | `src/components/ContactFormCard.jsx` | Accessible validated lead form with honest simulation state |
| `AppointmentModal` | `src/components/AppointmentModal.jsx` | Guided appointment preview dialog with patient profile selector |
| `EmergencyDrawer` | `src/components/EmergencyDrawer.jsx` | Priority call panel with `tel:` links and directions |
| `TreatmentModal` | `src/components/TreatmentModal.jsx` | Full verbatim clinical description reader + direct booking CTA |

---

## 6. Motion Principles

- **Primary Easing Curve:** `SANCTUARY_EASE = [0.22, 1, 0.36, 1]` — calm deceleration reminiscent of a quiet architectural space.
- **Scroll Reveals:** Subtle `22px` upward translation, `0.65s` duration, `once: true`, `amount: "some"` so tall cards on small screens never stay stuck at `opacity: 0`.
- **Page Transitions:** Quick `0.28s` fade + gentle lift across routes via `<AnimatePresence mode="wait">`.
- **Reduced Motion:** Wrapped in `<MotionConfig reducedMotion="user">` plus CSS fallback rules in `src/index.css`.
