# Client Requirement Analysis — Sakthi Dental Clinic

**Project:** ShadowFox Advanced UI/UX Design Challenge  
**Client:** Sakthi Dental Clinic, Hosur, Tamil Nadu, India  
**Source of Truth:** Official ShadowFox Advanced Task Brief (`Sakthi Dental Clinic Client Project Description`)  
**Prepared by:** Digital Design Agency Team  

---

## 1. What the Client Wants

Sakthi Dental Clinic is an established, trusted local healthcare provider in **Hosur, Tamil Nadu**, founded in **2004** by **Dr. Anupriya** (graduated 2000; six years at Mathura Clinic; over a decade serving as a dental consultant at the Primary Health Center at Chandara Hospital).

The clinic specializes in **compassionate, modern dental care tailored especially for women, children, and families**, spanning routine preventive care through advanced restorative, cosmetic, surgical, implant, laser, and orthodontic procedures.

### Explicit Expectations from the Brief
- **Clean, modern, minimalistic design** that radiates professionalism, warmth, and credibility.
- **Smooth flow of content** with clear, intuitive navigation across core pages/sections (`Home`, `About Us`, `Treatments`, `FAQs`, `Contact`, and `Privacy Policy`).
- **Soft, welcoming color palette** (brief notes lavender, white, or pastel tones, plus a blue/pink clinic accent for form CTAs) and clean, accessible typography.
- **Strong emphasis on key sections:**
  - Hero with women/children/family headline & CTAs (`Fix an Appointment` + optional `Emergency Dental Support`).
  - Assurance / Welcome Banner (`"You are always in safe hands. We are ready to help, anytime."`).
  - Why Choose Sakthi Dental Clinic (4 core pillars).
  - Core Treatments preview (6 featured on Home + CTA to full 15-treatment directory).
  - Verified Patient Testimonials (3 exact patient quotes provided).
  - Clinic Highlights / Amenities (5 listed facilities with icons).
  - About Us (Dr. Anupriya biography, Vision & Mission, 9-doctor team roster).
  - Dedicated Treatments view (all 15 detailed treatment descriptions).
  - FAQs (all 14 patient questions & answers).
  - Contact Us (`"We would love to hear from you"` form + `"Reach us"` clinic details).
  - Verbatim Privacy Policy (9 sections including COPPA compliance).
- **Functional requirements:** Mobile responsiveness, cross-browser compatibility, SEO-optimized semantic structure, clean code, and fast-loading assets.
- **Note on external Drive link & button behavior:** The brief states that web development handles actual booking backend actions (so front-end CTAs must present complete interactive UX while transparently noting client-side simulation for forms) and allows any copyright-free images/icons. No embedded Drive asset URL was present in the exported Google Doc; therefore, cohesive, bespoke, copyright-free imagery has been generated specifically for Sakthi Dental Clinic.

---

## 2. Who the Target Users Are

The brief explicitly defines a **diverse, multi-generational community audience** in and around Hosur:

| Audience Segment | Primary Needs & Concerns | Key Decision Drivers | Device Profile |
| --- | --- | --- | --- |
| **Women & Mothers** (primary focus) | Gentle, trustworthy, judgment-free care for themselves and their family; discreet cosmetic/orthodontic options; easy scheduling | Female founder (Dr. Anupriya), specialization in women & children, clean serene atmosphere, honest reviews | Primarily mobile |
| **Parents & Guardians** | Pediatric-friendly, pain-free experience for children; braces timing guidance; clarity on milk-tooth treatments and preventive habits | Safe-hands reassurance, gentle dentists, pediatric expertise, clear FAQs, parking & easy access | Mobile & tablet |
| **Senior Citizens** | Readable typography, straightforward navigation, dentures/implants clarity, comfortable access without mobility stress | Wheelchair access, pickup & drop-off support, hassle-free parking, direct phone numbers | Mobile & desktop (larger type needs) |
| **Working Adults & Young Professionals** | Scaling/whitening, clear aligners, wisdom tooth relief, evening & weekend availability | Daily timings, modern laser/aligner tech, transparent treatment overview, quick appointment CTA | Mobile & desktop |

---

## 3. What Problems the Landing Page Must Solve

1. **Dental Anxiety & Trust Deficit:** Many first-time visitors (especially children, mothers, and seniors) delay dental visits due to fear of pain or impersonal clinics. The page must immediately feel serene, human, and reassuring — never cold, sterile, or salesy.
2. **Information Overload Across 15 Treatments:** Presenting 15 detailed clinical treatments on one wall of text overwhelms patients. The Home Page must curate the 6 core services cleanly while offering effortless access to the full categorized 15-treatment directory.
3. **Accessibility for Diverse Ages:** Small low-contrast text, confusing nav menus, or cramped tap targets alienate senior citizens and busy mobile parents.
4. **Local Discovery & Logistics Friction:** Patients in Hosur want instant clarity on location (Anthivadi, Hosur), daily hours, parking, wheelchair access, pickup/drop-off support, and emergency phone numbers.
5. **Conversion Hesitation Without Backend Pressure:** Visitors must feel confident taking the next step (`Fix an Appointment`, calling directly, or sending an inquiry) while seeing transparent disclaimers where data (like official treatment fees or live backend scheduling) is not supplied in the brief.

---

## 4. What Actions Visitors Should Take

### Primary Conversion Action
- **Fix an Appointment** — opens an accessible, step-guided appointment request modal (client-side validated simulation) or jumps directly to the inquiry form.

### Secondary & Supporting Actions
- **Emergency Dental Support** — immediate access to the clinic's two published phone numbers (`+91 9862890897` / `+91 9363298118`) via `tel:` links and calm urgent-care reassurance.
- **View Full List of Treatments** — navigates to the complete 15-treatment explorer with category filtering and readable detail modals/drawers.
- **Meet Dr. Anupriya & Team** — builds clinical credibility via the About Us view with full bio, Vision & Mission, and 9-doctor team.
- **Submit Inquiry Form** — validates required fields (`Name`, `Email`, `Phone Number`) and optional `Your Message` / `Service Interest` with clear feedback.
- **Browse FAQs** — self-service answers to 14 common patient concerns before booking.

---

## 5. What Information Users Need Before Converting

1. **Specialization Fit:** Does this clinic understand women, children, and multi-generational family needs?
2. **Clinical Credibility:** Who leads the clinic? (Dr. Anupriya, 20+ years experience, founded 2004, Chandara Hospital PHC consultant) and what specialists are available? (Prosthodontist, Endodontist, Orthodontist, Implantologist, Laser Surgeon, Aligners Partner, Oral & Maxillofacial Surgeon, Dental Surgeon).
3. **Available Treatments:** Is my specific concern covered (from scaling and fillings to implants, RCT, laser care, pediatric care, braces, and aligners)?
4. **Comfort, Safety & Logistics:** Modern technology, painless/gentle approach, location in Hosur, parking, wheelchair accessibility, pickup & drop-off support, daily availability.
5. **Social Proof:** Real voices from local patients (Manisha M, Mr. Arun Kumar, Mrs. Revathi S.).
6. **Practical Pricing Expectation:** Note that **no official pricing was provided in the brief**. Therefore, the site must NOT invent actual clinic tariffs; any fee guide included must be explicitly labelled as **Illustrative Reference Only (INR ₹)** awaiting clinic confirmation after clinical examination.
7. **Clear Next Step & Privacy Assurance:** Simple contact form, direct phone numbers, email, address, and full Privacy Policy (including COPPA notice).

---

## 6. How the Design Will Support the Client's Objectives

| Client Objective | Design Strategy & Translation |
| --- | --- |
| Warm, modern, minimalistic identity | **Architectural Sanctuary** visual language: porcelain-lavender canvas (`#FAF9FC`), royal iris primary (`#4F3D85`), clinical cerulean links (`#2D66A3`), warm lotus rose warmth (`#C45B7A`), pairing editorial serif **`Fraunces`** with accessible sans **`Plus Jakarta Sans`**. |
| Immediate clarity within 3 seconds | Asymmetric editorial hero presenting headline, specialization context, primary + secondary CTAs, clinic trust metadata, and warm architectural clinic imagery right above the fold. |
| Build deep credibility before asking for action | Sequential narrative rhythm: Hero → Assurance Banner → Why Choose (4 pillars) → Core Treatments (6 cards) → Dr. Anupriya & 9-Doctor Preview → Clinic Facilities (5 amenities) → Illustrative Fee Transparency → Authentic Testimonials (3 exact quotes) → FAQ teaser → Conversion CTA → Inline Lead Form → Organized Footer. |
| Mobile-first & senior-friendly usability | Generous base type (`16px`–`17px`), minimum `44px–48px` tap targets, high WCAG AA/AAA contrast, crisp focus states, sticky compact header with quick call access, and zero jarring clutter. |
| Respect factual accuracy | Preserve all 15 treatments, all 9 doctors, all 3 authentic testimonials, all 14 FAQs, exact contact details, and verbatim 9-section Privacy Policy. |

---

## 7. Brief Reconciliation Notes (Items Flagged for Client Confirmation)

During our analysis, we identified three minor factual items in the official brief that we preserve faithfully on the site while flagging for the client before production launch:

1. **Operating Hours Discrepancy:**
   - Under *Clinic Highlights / Amenities*, the brief lists: **“Doctors available daily (9 AM - 9 PM)”**.
   - Under *Contact Us → Reach us → Timings*, the brief lists: **“Sunday to Saturday: 9am to 7pm”**.
   - *Action taken:* Each exact string is displayed in its respective section (`Amenities` and `Contact`), and a subtle confirmation note is recommended to Sakthi Dental Clinic prior to final launch.
2. **Doctor Name Spelling:**
   - Doctor #9 is spelled **“Dr. Ajay Jumar (Oral & Maxillofacial Surgeon)”** in the brief. Preserved verbatim pending confirmation of whether the intended spelling is *Kumar*.
3. **Pricing Not Provided & Referenced Drive Link:**
   - No official treatment fee schedule is included in the brief. An explicitly badged **Illustrative Reference Guide (INR ₹)** is provided to illustrate how pricing transparency can be presented without misrepresenting official Sakthi Dental Clinic prices.
   - References to banner images/icons "in the drive link" contain no embedded URL in the exported document; cohesive, original, copyright-free imagery and Lucide icons are used in their place.
4. **Placeholder Note on Social Links:**
   - The brief requests Instagram, Facebook, and YouTube icons in the footer without supplying specific handle URLs. Links are styled accessibly and marked as awaiting official clinic social handles.
