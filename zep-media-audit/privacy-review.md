# Privacy, PII, Confidentiality & Compliance Audit — ZEP Construction

## 1. Classification Overview (`126 / 126` Audited Assets)
- **`CLEAR`** (Safe on privacy/PII/third-party grounds; no release needed): **`44`** assets (`21` ready-to-use photos + `4` concept renders needing ownership/render label check + `19` privacy-clean quality/dupe rejects).
- **`REVIEW`** (Conditional; contains minor/partial human visibility, occupied household context, unverified 3D concept provenance/screen UI, or non-public layout drawings): **`45`** assets.
- **`BLOCKED`** (Strict Do-Not-Publish without explicit legal remedy/consent — or permanently excluded due to confidential PII, wrong brand typo, third-party signage/watermarks, safety liabilities, or private documents): **`37`** assets.

*(Important Note: Phase 1 byte/header forensics confirmed EXIF/GPS camera metadata is already stripped across all 113 WhatsApp/render JPEGs: `raw_exif_header_present: false`, `possible_gps_ifd: false`. All privacy risks discovered below reside **in filenames, burned-in pixels, or audio streams**.)*

---

## 2. Detailed Risk Findings & Specific Flagged Assets

### A. Personal Client Identifiers & Business Names in Source Filenames (`8` Files)
Never propagate raw filenames into public `<img>` paths, `<alt>` tags, CSS, API responses, or Git commits:
- `1 MR PAWAR.jpg.jpeg`, `2 MR PAWAR.jpg.jpeg` -> Map strictly to neutral ID `project-05`.
- `YADAV DAIRY_1 - Photo.jpg.jpeg`, `YADAV DAIRY_2 - Photo.jpg.jpeg` -> **Also displays `यादव डेअरी` signage in pixels** (`BLOCKED`). Neutral group ID: `project-06`.
- `MR OMKAR SAHEB.pdf`, `MR OMKAR SAHEB (1).pdf` -> `BLOCKED` private PDF (`pdf-group-b`).
- `mr saurabh sir.pdf` -> `BLOCKED` private PDF (`pdf-group-c`).
- Note also `MODEL REV_ 2.pdf` -> Neutral filename, yet `BLOCKED` as private client design presentation (`pdf-group-a`).

### B. Spoken PII, Personal Addresses, Owner/Client Full Names & Phone Numbers in Videos (`8` Videos)
- **`WhatsApp Video 2026-11-25 at 8.43.57 PM.mp4`** (plus compressed copies **`8.43.58 PM.mp4`** and **`8.43.59 PM.mp4`**) — **`BLOCKED`**:
  - Spoken audio names homeowner **`Sudhirkumar Awale`** and reveals exact residential area **`Kharghar, Navi Mumbai Sector 12`**.
  - Burned-in frame overlays expose phone numbers **`70578 97434`**, **`9763799777`**, and personal name **`Ganesh Pawar`**.
  - Depicts unconsented recognizable homeowner couple, workers, bystanders, and background political party flags.
- **`WhatsApp Video 2026-11-25 at 8.44.06 PM.mp4`** — **`REVIEW`**:
  - Top banner displays phone numbers (`7057897434 / 9763799777`), voiceover names **`Karad`**, and multiple residents appear in testimonials (requires signed video releases).
- **`WhatsApp Video 2026-11-25 at 8.46.55 PM.mp4`** — **`BLOCKED`**:
  - Exposes apartment unit door **`A-83`**, voiceover mentions **`Belapur / Kharghar`**, public commuters/traffic on scooter ride, and third-party storefront **`शंभर मोबाईल`** on railway platform.
- **`WhatsApp Video 2026-11-25 at 8.46.56 PM.mp4`** — **`REVIEW`**:
  - Exposes unit **`A-83`** doorway, recognizable ZEP workers, and bold red marketing text overlays.
- **`WhatsApp Video 2026-11-25 at 8.46.58 PM (1).mp4`** — **`REVIEW`**:
  - Recognizable site workers' faces + subtle `Zep_Construction` watermark.

### C. Brand Misspelling / Wrong Name & Burned-In Personal Watermarks (`2` Assets)
- **`WhatsApp Video 2026-11-25 at 8.46.58 PM.mp4`** — **`BLOCKED`**:
  - Instagram text overlay spells the company name incorrectly as **`@ZAP CONSTRUCTION`** (`ZAP` instead of `ZEP`), alongside recognizable homeowner opening the door, intimate pooja altar, kitchen LPG cylinder, and `TATA PLAY` antenna dish.
- **`WhatsApp Image 2026-11-26 at 1.00.34 AM (1).jpeg`** — **`BLOCKED`**:
  - Lower-left camera watermark reveals private photographer tag: **`vivo V23e · Mr.AJ / May 3, 2023, 12:10`**, plus 6 identifiable workers.

### D. Third-Party Workshop Provenance & Studio Watermarks (`10` Images — `third-party-workshop-01`)
- **`1.00.15 AM (1)` through `1.00.26 AM.jpeg`**: All depict a hands-on **Catalan Vault with Mud Pots** workshop (`1.00.20 AM (1)` carries explicit Instagram credit **`CATALAN VAULT / @ARTNSPACESTUDIO`**; `1.00.23 AM` banner explicitly credits **`Ar. Rahul ... / Ar. Pravin Mali`**; `1.00.20 AM` table carries vendor label **`Suyog-`**). Publishing external workshop photos under ZEP's project portfolio creates severe plagiarism/misrepresentation risk. Marked **`BLOCKED`/`REVIEW`** and excluded.

### E. Vehicle License Plates, Third-Party Business Signage & Neighbor Privacy (`7` Images)
- **`WhatsApp Image 2026-11-26 at 1.00.35 AM.jpeg`** (`BLOCKED`): Clearly reads commercial shop signboard **`विनोद जनरल स्टोअर्स`** and foreground motorcycle license plates (**`MH... 8613`**, scooter **`68...`**).
- **`WhatsApp Image 2026-11-26 at 12.59.59 AM.jpeg`** (`BLOCKED`): Background food cart sign reads **`...SH CHINESE`**, auto-rickshaw, street clutter.
- **`WhatsApp Image 2026-11-26 at 1.00.08 AM (1).jpeg` & `1.00.08 AM.jpeg`** (`BLOCKED`): Foreground parked motorcycle front/plate + 4 conversing locals.
- **`WhatsApp Image 2026-11-26 at 1.00.43 AM (1).jpeg`**, **`1.00.43 AM.jpeg`**, **`12.59.56 AM (1).jpeg`** (`BLOCKED`): Prominently expose adjacent occupied multi-story residential homes (`balcony laundry, open windows, painted wall lettering`) plus workers.
- **`WhatsApp Image 2026-11-26 at 12.59.59 AM (1).jpeg`** (`REVIEW`): Worker back shirt displays Marathi vendor print **`समृद्धी टे...`** plus faint chalk **`L7`** on column.

### F. Recognizable Unconsented Faces & Intimate Lived-In Domestic Spaces
- **Group Selfies & Site Portraits (`BLOCKED` unless signed release obtained):** `1.00.41 AM.jpeg`, `1.00.42 AM (1).jpeg`, `1.00.42 AM (2).jpeg` (3–4 recognizable men on roof slab), `8.44.04 PM (1).jpeg` (front-facing site engineer), `1.00.09 AM.jpeg` (elderly person peeking from shed doorway), `12.59.35 AM.jpeg` (young resident lounging barefoot on hall sofa).
- **Partial/Small Worker Profiles (`REVIEW` — better replaced by rear-facing `CLEAR` ZEP shots):** `8.44.00 PM`, `8.44.01 PM (1)`, `8.44.01 PM`, `8.44.02 PM`, `8.44.03 PM`, `8.44.04 PM`, `1.00.00 AM`, `1.00.01 AM`, `1.00.06 AM (1)`, `1.00.06 AM`, `1.00.09 AM (1)`, `1.00.12 AM (1)`, `1.00.14 AM`, `1.00.36 AM (1)`, `1.00.40 AM (1)`, `1.00.40 AM`.
- **Intimate Domestic Privacy (`BLOCKED` in `project-03`):**
  - `12.59.31 AM.jpeg`: Inhabited bedroom open wardrobe, family clothing, household grain sacks, personal items.
  - `12.59.32 AM.jpeg` & `12.59.33 AM (1).jpeg`: Personal kitchen utensils, calendar, broom, LPG gas tank, flour sack.
  - `12.59.34 AM.jpeg` & `12.59.38 AM.jpeg`: Private family Pooja altar and ceremonial worship articles.
  - *(Note: `12.59.26 AM (1)` housewarming garlands, `12.59.28/29/31 (1)/38 (1)` lived-in bathrooms/toiletries, `12.59.27 AM (2)` orange retail shop bag on coffee table, and `12.59.27 AM (1)` charger cord + wall art -> conservatively rated **`REVIEW`**).*
- **Confidential Client Structural Drawings (`REVIEW`):**
  - `8.44.02 PM (1).jpeg`: Printed **`CENTER LINE PLAN`** (`C1..C13`, footing dimensions) legible in engineer's hands.

### G. Occupational Health, Safety & Environment (HSE) Risk Flags
- **`WhatsApp Image 2026-11-26 at 1.00.43 AM (1).jpeg`** (`BLOCKED`): Workers perched high on exterior multi-story bamboo scaffolding without harnesses or hard hats (`major brand & safety liability`).
- **`WhatsApp Image 2026-11-26 at 12.59.58 AM.jpeg`** (`REVIEW`/Reject): Worker standing barefoot directly atop exposed steel reinforcement bars.

---

## 3. Consent & Remediation Checklist Before Any `REVIEW` Promotion
1. **Team Member Consent Form:** Obtain written model releases + verified names/roles if ZEP wishes to publish `1.00.41 AM.jpeg` (slab team) or `8.44.04 PM (1).jpeg` (site engineer).
2. **Homeowner Interior Release:** Obtain written approval from the `project-03` homeowner before publishing `12.59.27 AM (1).jpeg` (full living room with art/charger) or `12.59.33 AM.jpeg` (after cropping far hall door glare).
3. **3D Concept Rights Check:** Confirm in writing that `1.00.36 AM.jpeg` (`project-07` render), `8.44.07 PM` (`project-02`), and `12.59.25 AM.jpeg` (`project-17`) are ZEP Construction original designs cleared for portfolio showcase (never omit *"3D Concept Render"* caption). Request raw exports for monitor photos `1.00.31 AM (1)` / `1.00.33 AM`.
4. **Deployment Hygiene:** Before production rollout, ensure raw `public/images/All Images/` (`126` confidential source files + `4` PDFs) is **NOT shipped publicly** in the deployed Next.js static `public/` directory (move source archive outside `public/` in a future cleanup phase after audit approval).
