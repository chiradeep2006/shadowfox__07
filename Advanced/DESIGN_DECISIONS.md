# Design Decisions — Sakthi Dental Clinic

**Project:** ShadowFox Advanced UI/UX Design Challenge  
**Creative Direction:** *Architectural Sanctuary — Modern Clinical Serenity*  
**Client:** Sakthi Dental Clinic, Hosur, Tamil Nadu  

---

## 1. How the Client Requirements Were Interpreted

Rather than defaulting to a generic blue-and-white dental template or reusing past portfolio/skincare design systems, we grounded every design decision in **who Sakthi Dental Clinic serves**: women, children, parents, working adults, and senior citizens in **Hosur, Tamil Nadu**, led by **Dr. Anupriya** (20+ years of experience, established 2004).

### Key Requirement → Design Translations
1. **“Lavender, white, or pastel shades” + “blue/pink primary accent”:**  
   Elevated into a dignified editorial palette: Porcelain Alabaster (`#FAF9FC`), Wisteria Mist (`#F1ECF8`), Royal Iris (`#4F3D85`), Clinical Cerulean (`#2D66A3`), and warm Lotus Rose (`#C45B7A`), grounded by Nocturne Plum (`#191326`) for high-contrast conversion bands and the footer.
2. **“Specialized dental care for women, children & families”:**  
   Positioned front-and-center in the Hero using warm editorial typography (`Fraunces` italic accent on *Women, Children*), supported by an assurance banner with calm consultation photography (featuring natural lavender clinic accents) and direct access to pediatric/orthodontic answers.
3. **Diverse age accessibility (including senior citizens):**  
   Larger comfortable body copy (`15px–17px`), generous line-height (`1.68–1.8`), strong WCAG AA/AAA text contrast, generous `44px–54px` tap targets, clear icon+text labels, and a sticky mobile call button.
4. **Multi-page brief vs. seamless landing experience:**  
   The flagship Home view tells the complete story from first impression through conversion (11 carefully paced sections), while hash-routed dedicated pages serve the full **About Us** (bio, timeline, Vision & Mission, 9 doctors), **Treatments** (all 15 verbatim treatments, searchable & filterable), **FAQs** (all 14 Q&As), **Contact Us**, and verbatim **Privacy Policy**.

---

## 2. Why This Layout Was Selected

### Asymmetric Architectural Hero (No Generic Centered Box)
- Visitors immediately see **what** the clinic does, **who** it specializes in, **where** it is (`Anthivadi, Hosur`), and **how** to act (`Fix an Appointment` or `Emergency Dental Support`) within 3 seconds.
- A sculpted arch-masked clinic photograph (`border-radius: 14rem 14rem 2rem 2rem`) softens the clinical geometry, evoking architectural serenity and emotional warmth rather than sterile hospital boxes.
- Floating accessibility badge (`Wheelchair & Pickup`) surfaces key local differentiators right above the fold without cluttering the headline.

### Intentional Rhythm Across the Home Page
1. **Hero** → Immediate value proposition & dual CTAs.
2. **Assurance Banner** → Emotional reassurance (*“You are always in safe hands.”*) before clinical detail.
3. **Why Choose Sakthi** → 4 varied tonal bento cards (avoiding identical repetitive boxes).
4. **Explore Our Services** → Asymmetric 12-column showcase of the 6 core brief services (`7+5`, `4+4+4`, `12` banner row) + CTA to all 15 treatments.
5. **Dr. Anupriya & 9-Doctor Preview** → Dual photo collage + honest monogram team roster linking to About Us.
6. **Clinic Facilities** → Scannable 5-column horizontal strip for all logistics/accessibility details.
7. **Illustrative Fee Reference (INR ₹)** → Addresses patient anxiety around cost transparently while **never** misrepresenting sample ranges as official Sakthi Dental Clinic tariffs.
8. **Patient Voices** → Auto-rotating spotlight stage paired with all 3 authentic brief testimonials visible simultaneously.
9. **FAQ Teaser** → Reduces pre-booking objections with top 4 questions before linking to all 14.
10. **Final Conversion Band** → High-contrast Nocturne Plum spotlight with **one singular primary CTA** to minimize decision fatigue.
11. **Inline Lead Capture & Reach Us** → Exact brief-specified split (`We would love to hear from you` + `Reach us`) so visitors never have to hunt for contact details.

---

## 3. Why Colours and Typography Were Selected

### Colour Psychology
- **Porcelain Alabaster (`#FAF9FC`) & Wisteria Mist (`#F1ECF8`):** Low-glare, soothing, distinctly non-sterile surfaces that reduce dental anxiety while honoring the brief’s lavender/white direction.
- **Royal Iris (`#4F3D85`):** Authority, calm clinical professionalism, and WCAG AA+ contrast (`>8.5:1` with white text) for primary buttons and active states.
- **Clinical Cerulean (`#2D66A3`):** Subtle medical trust cue for links, diagnostics, and preventive categories.
- **Lotus Rose (`#C45B7A`):** Warm human empathy tailored to women’s and children’s care, reserved deliberately for `Submit` CTA, emergency accents, and italic warmth.

### Typography Pairing
- **`Fraunces` (Display Serif, optical size, 400–600):** Soft, human, editorial warmth — elevates the brand above generic tech/AI templates using `Inter`/`Roboto` everywhere.
- **`Plus Jakarta Sans` (UI & Body Sans, 400–700):** Open apertures and friendly geometry engineered for fast mobile reading and senior-citizen legibility.
- **`JetBrains Mono` (Metadata only, 400–500):** Crisp clinical indexing (`01`, `Q04`, phone numbers, category micro-labels) without overwhelming prose.

---

## 4. Ethical & Factual Integrity Decisions

- **No fabricated doctor portraits:** Rather than labeling generic stock headshots of unrelated individuals as *Dr. Anupriya* or her eight specialists, we designed dignified monogram profile cards with transparent notes indicating official portraits will be added by the clinic.
- **No invented official pricing:** The brief supplies no price list. We included an explicitly badged **Illustrative Sample Reference (INR ₹)** guide with a prominent amber notice stating official fees are confirmed after clinical examination.
- **No fabricated testimonials:** Only the 3 authentic brief quotes (`Mrs. Revathi S.`, `Manisha M`, `Mr. Arun Kumar`) are used verbatim.
- **Transparent photography sourcing:** Only calm, modern, brand-harmonized dental photographs (downloaded from Unsplash into `public/images/`) were retained after visual QA; rejected jarring surgical or mismatched stock shots were removed. Note: image-generation quota returned HTTP 429 during this session, so curated copyright-free stock imagery was used as expressly permitted by the brief.
- **Honest form simulation:** Both the inline Contact form and the `Fix an Appointment` modal perform full accessible validation and clearly disclose that submissions are client-side previews (no live backend server is connected).
- **Brief discrepancies preserved & flagged:** Daily hours (`9 AM - 9 PM` in Amenities vs. `9am to 7pm` in Contact) and doctor name (`Dr. Ajay Jumar`) are preserved faithfully and documented for clinic confirmation prior to launch.

---

## 5. How the User Journey Works

```mermaid
flowchart LR
    A["Land on Hero (3s Clarity)"] --> B{"Intent"}
    B -->|"Urgent Pain"| C["Emergency Support Drawer (tel: links)"]
    B -->|"Ready to Book"| D["Fix an Appointment Modal"]
    B -->|"Needs Trust First"| E["Assurance → Why Choose → Core 6 → Dr. Anupriya → Facilities"]
    E --> F["Illustrative Fee Guide + Real Reviews + FAQs"]
    F --> G["Final CTA Band or Inline Contact Form"]
    E --> H["Explore All 15 Treatments / About 9 Doctors / 14 FAQs"]
    H --> D
```

---

## 6. How Usability, Clarity & Motion Support Conversion

- **Custom Cursor (Desktop Only):** A soft trailing iris ring morphs into contextual micro-pills (`Book`, `Read`, `Call`, `Explore`, `Send`, `Urgent`), adding bespoke agency polish while disabling automatically on touch devices, inputs, and `prefers-reduced-motion`.
- **Magnetic Primary CTAs:** Gentle pointer-pull physics (`0.14–0.18` damping) give key conversion buttons tactile feedback without disorienting older users.
- **Progressive Disclosure:** Core 6 services, top 4 FAQs, and team preview keep the Home Page airy; click-to-open modals and dedicated subpages hold full clinical depth without vertical fatigue.
- **Semantic & Accessible Controls:** Skip-to-content link, `aria-expanded` accordions, `aria-invalid`/`aria-describedby` form errors, ESC-dismissible modals, `focus-visible` iris outlines, and `<MotionConfig reducedMotion="user">`.
