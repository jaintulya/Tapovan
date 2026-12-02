# Tapovan Vatsalyadham School (English Medium)

Official website and integrated content management system for **Tapovan Vatsalyadham School**, Gandhinagar, Gujarat — managed by **Jivan Jagruti Trust** and affiliated with **CBSE** (Affiliation No. `430592` • School Code `11722`).

---

## Tech Stack

- **Framework:** Next.js `14.2.18` (App Router) + React `18`
- **Language:** TypeScript `5` (strict mode)
- **Styling & Icons:** Tailwind CSS `3.4`, `lucide-react`, `next/font/google` (`Plus Jakarta Sans` & `Lora`)
- **CMS & Embedded Admin Studio:** Sanity v3 (`sanity`, `next-sanity`, `@sanity/vision`, `@sanity/image-url`, `@portabletext/react`, `styled-components`)
- **Hosting:** Netlify (Next.js Runtime with `revalidate = 60` ISR)

> **Compatibility Note:** This project uses Next.js 14 and React 18 paired with Sanity v3 (`sanity@^3.99.0`, `next-sanity@^9.12.3`). Do not upgrade `sanity` or `next-sanity` to newer major versions without also upgrading React and Next.js.

---

## Quick Start (Local Development)

### 1. Clone & Install

```bash
git clone <your-github-repo-url>
cd Tapovan
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` (already gitignored) and fill in your Sanity project details:

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_sanity_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
```

> **Note:** Even if `NEXT_PUBLIC_SANITY_PROJECT_ID` is left unset locally, the public website will still build and render using the built-in fallback data in `src/sanity/lib/defaultContent.json` and `public/assets/`. Only `/studio` requires a configured Project ID.

### 3. Run & Verify

```bash
# Start local development server (http://localhost:3000)
npm run dev

# Type-check TypeScript
npx tsc --noEmit

# Verify static asset integrity (public/assets references)
node scripts/verify-integrity.js

# Production build & local preview
npm run build
npm run start
```

---

## How Sanity CMS Works in This Project

### Embedded Admin Studio (`/studio`)
- Mounted at `/studio` via `src/app/studio/[[...tool]]/page.tsx` and configured in `sanity.config.ts`.
- Public site chrome (`TopBar`, `Navbar`, `Footer`, `FloatingActions`) is automatically hidden on `/studio/*` routes inside `src/components/SiteShell.tsx`.
- Inside `/studio`, admins have **3 top-level tabs**:
  1. **Structure:** Organized content manager (`src/sanity/structure.ts`) featuring the singleton **School Settings & Info** document followed by 9 content collections.
  2. **Vision:** Built-in GROQ query testing tool for developers.
  3. **Backup:** Custom one-click **Website Data & Media Backup (`.zip`)** tool (`src/sanity/plugins/backupTool.ts`, `src/sanity/components/StudioBackupTool.tsx`, `src/sanity/lib/zip.ts`).

### Fetching, Caching & Automatic Fallback Architecture
- All Sanity GROQ queries live in `src/sanity/lib/queries.ts`.
- All data fetching, merging, and fallback logic lives in **one layer**: `src/sanity/lib/data.ts` (typed via `src/sanity/lib/types.ts`).
- `src/sanity/lib/client.ts` uses `useCdn: false` combined with Next.js App Router ISR (`export const revalidate = 60` across routes and `layout.tsx`), so changes published in `/studio` appear on the live website within ~60 seconds without rebuilding the site.
- **Safe Fallback Rule:** If Sanity is unconfigured or unreachable, `fetchSanity` catches errors and automatically falls back to `src/sanity/lib/fallbacks.ts` (`src/sanity/lib/defaultContent.json`) and `public/assets/`.
- **Smart Catalog Management:** Once a Sanity dataset is seeded (`manageCatalogFromSanity: true` in **School Settings & Info**), Studio acts as the source of truth for PDFs, Gallery photos, and Facilities so editing, replacing, adding, hiding (`isVisible`), or deleting works cleanly. When `manageCatalogFromSanity` is `false` on a fresh unseeded Sanity project, individual edits safely merge over the built-in defaults.

### Turning Off or Migrating Away from Sanity in the Future
- **Disable CMS immediately (no code changes):** Remove `NEXT_PUBLIC_SANITY_PROJECT_ID` from your environment variables — the website falls back to static defaults automatically.
- **Switch to another CMS or database:** Update only the loader functions inside `src/sanity/lib/data.ts` to read from your new backend while keeping `src/sanity/lib/types.ts` intact. UI pages and components do not query Sanity directly.

---

## What Lives in Sanity (`/studio`) vs. Codebase (`src/`)

| Website Area | Editable in Sanity (`/studio`) | Code-Managed (`src/` & `public/`) |
| :--- | :--- | :--- |
| **School Identity & Contacts** | School Settings & Info (`School Info`, `Contact & Links` tabs): school name, CBSE affiliation/code, trust name, Principal name/phone, office phone, WhatsApp, email, address, hours, land area, sessions, enquiry/social/map URLs | Header & footer layout, navigation menu links |
| **Top Announcement Bar** | Announcement Ticker (`notice`): message, prefix heading, optional CTA link, active on/off toggle | Ticker marquee animation |
| **Homepage** | Hero badge/headline/subtitle, 4 Quick Fact Highlights, Vision heading/summary/image, 4 Core Values, 4 Facility summary cards, 4 Featured Gallery photos, Testimonials, Academic Wings preview | Section layout, Tailwind styling, background Hero video (`public/assets/videos/hero-campus.mp4`) |
| **About Us** | Intro headline, motto quote, campus photo, banner, Mission/Vision/Philosophy pillars, Core Values, Trust description, Trust/SMC PDF links | Section layout |
| **Academics** | 4 Academic Stages (`Std 1–12`), feature photos, banner, Calendars/Holiday/Book List/Staff PDF links | Page layout & card color themes |
| **Campus Facilities** | 7 Facilities (or add new ones): title, category badge, image, caption note, description, bullet specs, banner | Card layout presets |
| **School Life** | Daily Timetable (`dailyScheduleItem`), School & Office Hours table, 4 Houses, 3 Activity Pillars, feature photos, banner | Timeline & crest visual layout |
| **Photo & Video Gallery** | Photo Gallery (`galleryPhoto`): add/replace/hide/delete photos across Campus, Academics, Sports, and Events categories, homepage feature flag, banner | Lightbox modal, mosaic grid layout, Campus Drone Video (`public/assets/videos/hero-campus.mp4`) |
| **CBSE Mandatory Disclosure** | Group A details (via School Settings) + CBSE & Academic PDFs (`complianceDocument`): upload/replace/add/hide Group B–E PDFs, banner | Group B–E filter UI & table structure |
| **Admissions & Contact** | Eligibility cards, 4-Step enrollment flow, Fee policy note, FAQs (`faqItem`), Admission Document Checklist (`admissionDocumentItem`), banners | Google Maps embed & contact quick-actions layout |
| **Branding & Static Pages** | Contact banner image | School crest logo (`public/assets/images/logo_4k.png`), app icon (`src/app/icon.png`), Privacy Policy copy (`src/app/privacy-policy/page.tsx`) |

---

## Key Project Files

```text
.
├── .env.example                           # Required env variable names (safe template)
├── next.config.mjs                        # Next.js config + cdn.sanity.io image allowlist
├── sanity.cli.ts                          # Sanity CLI config reading NEXT_PUBLIC_SANITY_* env vars
├── sanity.config.ts                       # Embedded Studio config (/studio, Structure, Vision, Backup)
├── scripts/
│   ├── seed-sanity.mjs                    # Generates staging data & runs Sanity dataset import
│   └── verify-integrity.js                # Verifies all local /assets/ references & public/ usage
├── public/assets/                         # Logo, hero/gallery video, and fallback images/PDFs
└── src/
    ├── app/                               # Next.js App Router pages + /studio/[[...tool]]
    ├── components/                        # Shared UI (SiteShell, Navbar, Footer, GalleryClient, etc.)
    └── sanity/
        ├── env.ts                         # Safe env var readers
        ├── structure.ts                   # Studio sidebar organization (Settings singleton + lists)
        ├── plugins/backupTool.ts          # Studio "Backup" tab plugin
        ├── components/StudioBackupTool.tsx# Browser-side .zip backup builder & downloader
        ├── schemaTypes/                   # 10 Sanity document schemas
        └── lib/
            ├── client.ts                  # Guarded next-sanity client (null-safe when unconfigured)
            ├── image.ts                   # Guarded @sanity/image-url helper
            ├── queries.ts                 # GROQ queries
            ├── types.ts                   # Shared TypeScript interfaces
            ├── defaultContent.json        # Baseline content synced with fallbacks & seeder
            ├── fallbacks.ts               # Default data loaders
            ├── data.ts                    # Server data fetchers + merge/fallback logic
            └── zip.ts                     # Zero-dependency browser PKZIP generator
```

---

## Seeding & Backing Up Sanity Data

### Seeding a Fresh Sanity Dataset (Developer CLI)
To populate an empty Sanity dataset with the baseline school content, photos, and PDFs from `src/sanity/lib/defaultContent.json` and `public/assets/`:

```bash
npx sanity login
npm run sanity:seed
```

*(Note: `npm run sanity:seed` generates a temporary gitignored staging bundle and runs `npx sanity dataset import` with `--missing`. Use `node scripts/seed-sanity.mjs --import --replace` if you intentionally want to overwrite existing seeded IDs.)*

### Taking Backups
- **For School Admins (No Code / Browser Only):**
  1. Open `<your-domain>/studio` and sign in.
  2. Click the **Backup** tab in the top navigation bar.
  3. Click **Download Full Backup (.zip)**.
  4. The downloaded archive contains:
     - `images/` and `files/` (all live photos and PDFs directly viewable on any device)
     - `content/all-documents.json` (human-readable backup of all CMS content)
     - `data.ndjson` (Sanity-compatible import file)
- **For Developers (CLI Backup / Restore):**
  ```bash
  # Export full dataset + assets
  npx sanity dataset export production backup.tar.gz

  # Restore either a .tar.gz archive or an unzipped /studio Backup folder
  npx sanity dataset import <backup.tar.gz-or-folder> production --replace
  ```

---

## Deploying to Netlify

1. Connect the GitHub repository to Netlify (Next.js build command: `npm run build`).
2. Add these 3 environment variables in **Netlify → Site configuration → Environment variables** (for all scopes/contexts):
   - `NEXT_PUBLIC_SANITY_PROJECT_ID`
   - `NEXT_PUBLIC_SANITY_DATASET` (e.g. `production`)
   - `NEXT_PUBLIC_SANITY_API_VERSION` (`2024-01-01`)
3. Run **Deploys → Trigger deploy → Clear cache and deploy site** after saving env variables so Next.js bakes `NEXT_PUBLIC_*` values into the `/studio` client bundle.
4. In **Sanity Dashboard (`sanity.io/manage`) → Your Project → API → CORS origins**, add your live site URL (for example `https://your-site.netlify.app` and your custom domain, without a trailing slash) with **Allow credentials** enabled so admins can sign in at `/studio`.
5. Invite school administrator email addresses under **Sanity Dashboard → Access / Members**.
