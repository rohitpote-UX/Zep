# Private PDF Project Context (Internal Audit Reference Only)

> [!CAUTION]
> **CONFIDENTIAL / NON-PUBLIC DOCUMENT AUDIT:**
> All 4 PDF files in `public/images/All Images/` are classified **`BLOCKED`** for public publication. Never copy, link, embed, or expose these PDFs (or their client-identifying filenames) inside `public/images/zep/`, frontend routes, API endpoints, or public SEO metadata.

---

## 1. Audited PDF Inventory

| Private Filename (`All Images/...`) | File Size | SHA-256 Hash | Pages | Visual Content & OCR Verification | Duplicate Status | Disposition |
| :--- | ---: | :--- | :---: | :--- | :--- | :--- |
| `MODEL REV_ 2.pdf` | `8,877,244 B` (`8.47 MB`) | `47c36c7b856ced15f2269923d4f0cf888b1749794bd8b7e1c289813f6e49e8a9` | `5` | 3D exterior architectural renders (5 angles of 2-story sloped-roof house). **Zero client text/watermarks inside rendered pixels.** | Unique (`pdf-group-a`) | **`BLOCKED`** (Private Design Presentation) |
| `MR OMKAR SAHEB.pdf` | `4,431,007 B` (`4.23 MB`) | `c7b8aae22294c7ac060b2b72e5163900dd39663a888ae7804b5d07352d9c41b1` | `3` | 3D exterior renders (3 angles of contemporary flat-roof house). **Zero pixel OCR/text**; personal name in filename only. | Original (`dup_pdf_01`, `pdf-group-b`) | **`BLOCKED`** (Personal Client Name + Private Design Doc) |
| `MR OMKAR SAHEB (1).pdf` | `4,431,007 B` (`4.23 MB`) | `c7b8aae22294c7ac060b2b72e5163900dd39663a888ae7804b5d07352d9c41b1` | `3` | Identical byte-for-byte copy of `MR OMKAR SAHEB.pdf`. | **Exact Duplicate** (`dup_pdf_01`) | **`BLOCKED`** (Exact Duplicate + Private Name) |
| `mr saurabh sir.pdf` | `700,727 B` (`684 KB`) | `debec79e21b07ef39fd3df653787d7677da949f21f99594497fc7bf8cb20e61d` | `4` | 3D exterior renders (4 views of single-story clay-brick compound bungalow). **Zero pixel OCR/text**; personal name in filename only. | Unique (`pdf-group-c`) | **`BLOCKED`** (Personal Client Name + Private Design Doc) |

---

## 2. Internal Architectural Typology & Material Observations
This context helps ZEP verify actual service capabilities and architectural vocabulary internally (without exposing client identity):

1. **Group `pdf-group-a` (`MODEL REV_ 2.pdf` — Two-Level Sloped-Roof Modern Vernacular Residence)**
   - **Massing:** Ground + upper bedroom volume crowned with overhanging dark standing-seam / tiled gable roof and open-slat upper terrace pergola.
   - **Materials:** Exposed warm terracotta/laterite stone tile cladding blended with cool slate-grey plaster frames, dark window glazing, perimeter compound wall uplighting, and recessed corner portico.
   - **Cross-Reference to Supplied Photos:** **No built-phase or completed photo match exists in the 113 inspected JPEGs.**

2. **Group `pdf-group-b` (`MR OMKAR SAHEB.pdf` — Contemporary Charcoal Flat-Roof Two-Story Residence)**
   - **Massing:** Crisp rectilinear flat-slab boxes with double cantilevered roof fascias, ground timber-soffit entry porch, stepped stone garden pathway, and an external **helical/spiral steel staircase** ascending to the upper terrace deck.
   - **Materials:** Smooth light/medium warm-grey plaster, anodized dark window frames, warm timber ceiling soffit, and stone-paved terrace apron (`3D vehicles and casual courtyard seating included in render`).
   - **Cross-Reference to Supplied Photos:** **No matching built photo found in the 113 inspected JPEGs.** (Distinguished carefully from `project-07` `1.00.04 AM.jpeg`, which features three vertical slit windows and an enclosed interior portico stair.)

3. **Group `pdf-group-c` (`mr saurabh sir.pdf` — Single-Story Warm Brick & Veranda Courtyard Bungalow)**
   - **Massing:** Ground-level suburban/semi-rural residence framed within a continuous textured compound perimeter wall with dual sliding vehicle and pedestrian gates, projecting pitched clay-tile porch canopy over outdoor veranda swing, and upper pergola frame.
   - **Materials:** Warm red/terracotta clay-brick cladding accents paired with crisp off-white lime plaster walls, vertical timber slat screens, and red-tile hipped porch roofing.
   - **Cross-Reference to Supplied Photos:** **No direct built match found in the 113 inspected JPEGs.**

---

## 3. Compliance Directive
- Retain all 4 PDFs strictly within the private client archive (`public/images/All Images/` should later be moved/excluded or blocked via `.gitignore`/web-server rules if `All Images/` is not cleaned up before deployment!).
- If ZEP wishes to showcase high-res renders from `MODEL REV_ 2` or the other residential concepts in the future, ZEP must obtain **written client permission**, **re-export raw raster JPEGs/WebPs under neutral project slugs (`project-xx-...`)**, and disclose them clearly as *Architectural 3D Concept Visualizations*.
