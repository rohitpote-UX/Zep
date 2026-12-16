# ZEP Construction — Live Review, Round 2 (after colour & image enhancement)

Reviewed on the local dev server (`http://localhost:3000`) on desktop (1366×800) and mobile (375×812), in English and Marathi, across 14 routes. All routes return 200 and there are no console errors. The colour system, real photos, "Design → Built" slider, process timeline, WhatsApp/Call buttons and Marathi copy are working, and the site looks far better than before.

What follows is what still holds it back, ordered by impact.

---

## A. Must fix before anyone sees it (credibility)

1. **Admin/developer text is visible to customers** (EN and MR):
   - Home: *"Audited delivery records managed in Filament … marked verified in the Achievements admin panel"* (`AchievementsSection`).
   - Home: *"Verified client testimonials publish once approved in Filament Admin"* (`TestimonialsSection`).
   - About: *"… verified in Company Settings inside Filament Admin"*; Blog: *"… marked published inside Filament Admin"*.
   - Marathi shows the same: *"फिलामेंटमध्ये व्यवस्थापित अधिकृत प्रकल्प नोंदी"*.
   **Fix:** when there is no verified data, hide the block completely (or show a friendly customer message), never explain the CMS.
2. **Placeholder tokens are visible on every page:**
   - Footer, all pages: `[FULL_COMPANY_ADDRESS]`, `[CITY, MAHARASHTRA]`, `[OFFICIAL_EMAIL]`.
   - Project cards and the project detail page: `[CONFIRM WITH CLIENT]` for Location/Year (7× on home).
   - About: `[ZEP_DIRECTOR_NAME_01]`. Privacy and Terms: `[ZEP_REGISTRATION_NO]`.
   **Fix:** render nothing (hide the row) when a value is a placeholder. `isPlaceholderValue()` already exists in `src/lib/utils.ts`, so use it everywhere. Then get the real values from the client (`req.txt`).
3. **The 3-second preloader runs on every full page load.** `PRELOADER_SESSION_KEY` is defined but never used in `Preloader.tsx`. Opening a shared link, refreshing, or arriving from Google always costs 3+ seconds of black screen. On slow rural 4G this looks like the site is broken.
   **Fix:** show it once per session (sessionStorage), cap it at about 1.2s, and skip it on inner pages.
4. **The "मराठीत पहा? / View in Marathi?" card sits on top of content on desktop.** It is pinned at the top centre and covers headings on every scroll position. **Fix:** move it to the bottom-left corner on desktop, auto-hide it after about 8s or on first scroll, and never show it again once dismissed.
5. **Empty social block:** the footer "Channels" shows *Instagram* and *LinkedIn* as text with no links. Either add the real URLs or hide the block.

## B. Make it more attractive and interesting

6. **The hero is too dark.** The dusk house photo sits under a heavy overlay, so the house, the best thing on the page, is barely visible. Lighten the overlay to a bottom-only gradient, so the top 60% of the photo shows clearly. Add the slow Ken-Burns zoom, and on desktop add a small crossfade between 3 real photos (dusk house → stone porch → staircase).
7. **Too many repeats of the same photo.** The dusk house (`1.00.04 AM`) appears in the hero, Featured Project 01, Services → Residential, Commercial (up-angle), the gallery and the CTA. Rotate in the unused CLEAR photos (basalt plinth, hillside brickwork, marble room, staircase, filler-slab grid) so each section feels new.
8. **The page is very long.** Desktop is about 14,200px and mobile about 22,500px, roughly 28 phone screens.
   - On mobile, turn the 7 Services into a horizontal swipe carousel, or a 2-column icon grid without big photos.
   - Turn the 9 craft plates into a swipe carousel on mobile.
   - Collapse "Why Choose ZEP" into compact icon tiles.
   - Target under 14,000px on mobile.
9. **Add a "Numbers band" with real energy.** Replace the empty achievements block with a full-width terracotta→marigold gradient band showing the hero stats (8+ years, 15+ projects, 4.5★) with count-up, and Marathi labels in the MR version.
10. **Add a "Build your dream home in 5 steps" interactive strip.** Clicking a step shows its real photo large, which is more engaging than the current static grid. Keep it keyboard-accessible.
11. **Add an "Our work on the map" / service-area strip.** A simple illustrated Maharashtra outline with dots for the districts served (only districts the client confirms). It is very relatable for rural visitors.
12. **Add a "Free site visit" offer card.** One clear bilingual offer, such as *"मोफत साईट भेट व सल्ला / Free site visit & consultation"*, with Call and WhatsApp buttons. Only add it if the client confirms the offer.
13. **Testimonials currently show an empty box.** Until real reviews arrive, replace it with a **"Watch our clients speak"** tile that links to `/videos`, but only after video consent is confirmed. Otherwise hide the section.
14. **Simplify the technical captions for customers.** For example, "Cantilevered Twilight Elevation", "Mechanical Column Hacking Prep" and "Architectural Design Dossiers" become "Finished home at evening", "Column preparation before plaster" and "House plans & 3D designs". Keep the technical term as a small sub-label if needed.
15. **Small delights.** Add animated underlines on nav hover, a subtle tilt or lift on project cards, a coloured scroll-progress bar at the top (terracotta→marigold gradient), and a festive warm-light glow on the final CTA. Respect `prefers-reduced-motion`.
16. **Floating WhatsApp/Call buttons on desktop.** They show on mobile only. Show a compact version on desktop too, after the hero scrolls out of view.

## C. Still waiting on the client (`req.txt`)
Office address, email, map link, director name, registration number, the real project locations and years, written testimonials, social links, and consent for the 9 videos and 3 PDFs that are currently public.

---

### Suggested order
A1–A5 (about half a day) → B6–B8 (biggest visual gain) → B9–B10, B14–B16 → B11–B13 once the client confirms the content.
