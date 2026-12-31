# Responsive Design Notes — Sakthi Dental Clinic

**Approach:** Mobile-first structure carefully rebalanced across **Desktop (`≥1024px`)**, **Tablet (`640px–1023px`)**, and **Mobile (`<640px`)** rather than simply shrinking desktop layouts.

---

## 1. Breakpoint Architecture

| Breakpoint | Range | Navigation Pattern | Layout Strategy |
| --- | --- | --- | --- |
| **Mobile** | `< 640px` | Compact sticky bar with logo, quick-call `tel:` button & full-height slide drawer | Single-column editorial flow, stacked full-width CTAs, floating bottom-right quick-call button for seniors/parents |
| **Tablet** | `640px – 1023px` | Logo + call icon + `Fix an Appointment` pill + drawer toggle | Balanced 2-column grids for Why Choose, Core Treatments, Amenities, Doctors, and Testimonials |
| **Desktop** | `≥ 1024px` (up to `1320px` max) | Subtle top local trust strip + single-row primary nav with animated underlines + magnetic CTA | Asymmetric 12-column hero (`7/5`), asymmetric bento treatments (`7+5`, `4+4+4`, `12`), 5-col amenities ribbon, 3-col fee tier comparison, 7/5 contact split |

---

## 2. Specific Rebalancing Decisions

### Hero Section
- **Desktop:** Side-by-side 7/5 asymmetric composition with arch-masked clinic suite visual and floating `Wheelchair & Pickup` card anchored outside the left edge (`sm:-left-10 sm:bottom-24`).
- **Mobile:** Headline, subtext, and full-width stacked CTA buttons appear cleanly above the visual so busy parents immediately see the offer and actions without scrolling past a giant image. The floating reassurance card drops neatly below the arch image (zero overlap/clipping).

### Navigation & Touch Usability
- All buttons, nav links inside the drawer, filter chips, and accordion headers meet or exceed **`44px–52px` minimum touch targets**.
- Custom cursor activates **only** under `@media (hover: hover) and (pointer: fine)` and gracefully yields to native I-beam cursors on form inputs and standard taps on mobile/tablet.

### Core Treatments & All-15 Directory
- **Desktop Home:** Non-repetitive 12-column bento (`7+5` spotlight row, `4+4+4` triad, `12` horizontal Orthodontic showcase).
- **Tablet:** Clean 2-column grid for comfortable reading measure.
- **Mobile:** Full-width stacked cards with crisp spacing so long titles like *Artificial Complete Denture* and *Orthodontic Treatment* never cramp.

### Contact & Appointment Forms
- Required fields stack cleanly on mobile (`grid-cols-1`) and pair `Email` + `Phone Number` side-by-side from `sm:` upward.
- Input font sizes remain `0.94rem–0.95rem` (`~15–16px`) for effortless reading and reliable form usability across iOS/Android.
- `EmergencyDrawer` presents as a **bottom sheet** on mobile (`items-end rounded-t-[2rem]`) and a centered modal on larger viewports.

### Senior-Citizen & Accessibility Considerations
- Body copy stays generously sized (`15px–17px`) with high contrast (`>7.8:1` body ink on porcelain canvas).
- Subtle floating bottom-right phone button appears exclusively on mobile (`sm:hidden`) so seniors can reach Sakthi Dental Clinic in one tap from any page.
- Zero horizontal overflow (`overflow-x: hidden` on `body` + fluid `clamp()` typography).
