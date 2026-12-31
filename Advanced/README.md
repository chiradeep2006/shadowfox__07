# Sakthi Dental Clinic — ShadowFox Advanced UI/UX Design Challenge

A modern, serene, conversion-focused website designed and engineered for **Sakthi Dental Clinic (Hosur, Tamil Nadu)** based strictly on the official **ShadowFox Advanced Task Brief**.

---

## Project Highlights

- **Original Brand Identity (*Architectural Sanctuary*):** Porcelain Alabaster, Wisteria Mist lavender, Royal Iris (`#4F3D85`), Clinical Cerulean (`#2D66A3`), and warm Lotus Rose (`#C45B7A`), pairing **`Fraunces`** optical serif with **`Plus Jakarta Sans`** and sparse **`JetBrains Mono`** clinical indices.
- **Complete Multi-Page Experience (Hash Routed):**
  - **Home (`#/`):** Asymmetric architectural hero, Assurance banner, 4 Why Choose pillars, Core 6 Treatments bento, Dr. Anupriya & 9-specialist preview, 5 Clinic Facilities, Illustrative Fee Guide (INR ₹ clearly badged as sample), Authentic 3-quote Patient Voices rotator, 4-FAQ preview, Nocturne Plum conversion band, inline lead form, and Reach Us directory.
  - **About Us (`#/about`):** Full Dr. Anupriya biography, career timeline, Vision & Mission panels, and complete 9-doctor roster.
  - **Treatments (`#/treatments`):** All 15 treatments from the brief with category filtering, live search, and detail modals containing full verbatim clinical descriptions.
  - **FAQs (`#/faqs`):** All 14 patient Q&As searchable and filterable by category with smooth accordions.
  - **Contact (`#/contact`):** Split layout matching the brief (`"We would love to hear from you"` validated form + `"Reach us"` clinic details, Google Maps link, and visitor amenities).
  - **Privacy Policy (`#/privacy`):** Complete verbatim 9-section policy including COPPA compliance.
- **Premium Interactions:** Desktop-only custom cursor with morphing contextual pills (`Book`, `Read`, `Call`, `Explore`, `Send`, `Urgent`), magnetic CTA buttons, gentle scroll reveals, animated tab underlines, smooth accordions, and full `prefers-reduced-motion` support.
- **Ethical Transparency:**
  - Official prices were not supplied in the brief, so the Care Tiers section is explicitly labelled **Illustrative Sample Reference (INR ₹)**.
  - Forms perform full accessible client-side validation and transparently note that submissions are simulated (no live backend connected).
  - Official doctor portraits are represented with dignified monograms rather than substituting unrelated stock photos.
  - Minor brief discrepancies (operating hours `9 AM - 9 PM` vs. `9am to 7pm`; doctor #9 spelling `Dr. Ajay Jumar`) are preserved faithfully and documented in `CLIENT_REQUIREMENT_ANALYSIS.md`.

---

## Documentation Deliverables

| File | Purpose |
| --- | --- |
| [CLIENT_REQUIREMENT_ANALYSIS.md](./CLIENT_REQUIREMENT_ANALYSIS.md) | Interpretation of the official Google Doc brief, audiences, objectives, problems, and reconciliation notes |
| [DESIGN_DECISIONS.md](./DESIGN_DECISIONS.md) | Creative direction, layout rationale, typography/color psychology, ethical choices, and user journey |
| [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) | Complete token reference, typography scale, grid/spacing, radii, component inventory, and motion principles |
| [RESPONSIVE_DESIGN_NOTES.md](./RESPONSIVE_DESIGN_NOTES.md) | Desktop, tablet, and mobile rebalancing strategy and senior-friendly accessibility choices |

---

## Tech Stack

- **React 19** + **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** (scroll reveals, modals, cursor physics, reduced-motion respect)
- **Lucide React** (clean iconography)
- **Curated Copyright-Free Imagery** stored locally in `public/images/` (from Unsplash, visually checked for calm modern dental aesthetics)

---

## Getting Started

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```

---

## Project Structure

```
Shadow_fox_3/
├── public/images/              # Curated copyright-free clinic imagery
├── src/
│   ├── components/             # Logo, Cursor, Motion primitives, Header, Footer, Modals, Form
│   ├── data/clinicData.js      # Single source of truth strictly aligned with the brief
│   ├── pages/                  # Home, About, Treatments, FAQs, Contact, Privacy
│   ├── App.jsx                 # Hash routing, global modals/drawers, MotionConfig
│   ├── index.css               # Tailwind v4 @theme tokens & accessibility styles
│   └── main.jsx
├── CLIENT_REQUIREMENT_ANALYSIS.md
├── DESIGN_DECISIONS.md
├── DESIGN_SYSTEM.md
├── RESPONSIVE_DESIGN_NOTES.md
└── README.md
```

---

## Client & Credit

- **Client:** Sakthi Dental Clinic · B2/8, SBM Layout, Anthivadi, Hosur, Tamil Nadu 635109, India  
- **Email:** `info@sakthidentalclinic.in`  
- **Phone:** `+91 9862890897` / `+91 9363298118`  
- **Internship Track:** ShadowFox UI/UX Design Internship — Advanced Level
