# ZEP Construction — Operations, Deployment & Editorial Handover Guide

## 1. Architecture & Technology Stack

- **Frontend:** Next.js `16.4.6` App Router, React `19.3.1`, TypeScript strict mode, Tailwind CSS `4.3.5`, GSAP `3.15.1`, Lenis `1.3.28`, Framer Motion `14.14.0`, React Hook Form `7.92.0`, Zod `4.6.7`.
- **Backend & Admin:** PHP `8.2+`, Laravel `12` (`laravel/framework v12.74.0`), Filament Admin (`filament/filament v3.3.58`), MySQL 8.0 (production/staging) & SQLite (automated PHPUnit tests).
- **Decoupled Boundary:** Next.js communicates exclusively over HTTPS REST API (`/api/v1/*`) via `NEXT_PUBLIC_API_URL`. Next.js never connects directly to MySQL and never exposes private backend credentials in browser bundles.

---

## 2. Local Development Setup

### Backend (`backend/`)
1. Ensure PHP 8.2+ has `intl`, `gd`, `mbstring`, `openssl`, `fileinfo`, `pdo_mysql`, and `pdo_sqlite` enabled.
2. Copy `.env.example` -> `.env`, set `DB_*` (MySQL or SQLite), `FRONTEND_URL=http://localhost:3000`, `CORS_ALLOWED_ORIGINS=http://localhost:3000`, and SMTP settings.
3. Install dependencies & initialize:
   ```bash
   cd backend
   composer install
   php artisan key:generate
   php artisan migrate --seed
   php artisan storage:link
   php artisan zep:create-admin
   ```
4. Start API + Admin server & Queue worker:
   ```bash
   php artisan serve --port=8000
   php artisan queue:work --tries=3
   ```

### Frontend (project root)
1. Copy `.env.local.example` -> `.env.local` and set `NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api/v1`.
2. Start Next.js:
   ```bash
   npm install
   npm run dev
   ```

---

## 3. Managing Content in Filament Admin (`/admin`)

1. Sign in at `https://api.zepconstruction.example/admin`.
2. **Company Settings:** Edit company name, tagline, hero copy/media, address, verified phone/WhatsApp/email, social links, strengths, verified certifications, and speculative-careers toggle.
3. **Projects, Media & Progress:**
   - Create projects under **Portfolio -> Projects**, choose category, status (`Completed`, `Ongoing`, `Upcoming`), and toggle `Published` / `Featured`.
   - Upload project photos/videos or external HTTPS video URLs under the **Project Media & Gallery** relation tab. Always fill descriptive `alt_text`.
   - Under **Construction Progress Updates**, log site milestones. Leave **Progress % Approved** turned off until management approves disclosing percentage progress publicly.
   - Projects cannot be permanently deleted while published & featured; unfeature/unpublish first, or soft-delete and restore safely.
4. **Services, Team, Testimonials, Achievements, Blog & SEO:**
   - Only **Approved** testimonials and **Verified** achievements appear on the public website.
   - Manage page-specific titles, meta descriptions, and canonical paths under **SEO Settings**.
5. **Enquiries & Career Applications:**
   - Filter incoming leads under **Enquiries**, update status (`New -> In Review -> Contacted -> Archived`), and add internal notes.
   - Career resumes are saved on the private `local` disk (`storage/app/private`). Use **Download Resume** inside Filament **Career Applications**; resumes are never exposed in public storage.

---

## 4. Production Deployment Checklist

### Environments
Maintain separate `.env` configurations for **Development**, **Staging** (`.env.staging.example`), and **Production** (`.env.production.example`). Never run destructive migrations directly against production.

### Backend (PHP/Laravel Host)
- Serve over HTTPS with Nginx/Apache pointing strictly to `backend/public`.
- Set `APP_ENV=production`, `APP_DEBUG=false`, `ZEP_MEDIA_DISK=s3` (or CDN-backed object storage), `QUEUE_CONNECTION=database` (or Redis).
- Run deploy hooks:
  ```bash
  composer install --no-dev --optimize-autoloader
  php artisan migrate --force
  php artisan config:cache
  php artisan route:cache
  php artisan view:cache
  php artisan filament:optimize
  ```
- Configure Supervisor for `php artisan queue:work --sleep=3 --tries=3` (handles WebP thumbnails, enquiry/career emails, and Next.js ISR revalidation) and cron `* * * * * php artisan schedule:run`.

### Frontend (Vercel / Next.js Host)
- Set `.env.production` values (`NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_MEDIA_ORIGIN`, `REVALIDATE_SECRET`, `LARAVEL_API_URL`).
- Verify `GET /sitemap.xml` and `GET /robots.txt` resolve against production URLs.

---

## 5. Backups, Recovery & Troubleshooting

- **Database Backups:** Schedule daily automated encrypted `mysqldump` snapshots retained for 30 days plus pre-deployment snapshots before running `migrate --force`.
- **Media Backups:** Enable bucket versioning and cross-region replication on S3/object storage, plus daily backup of `backend/storage/app/private` (applicant resumes).
- **Troubleshooting:**
  - *CORS Errors:* Confirm `CORS_ALLOWED_ORIGINS` matches exact frontend scheme/host/port (`https://...`), then run `php artisan config:cache`.
  - *Stale Frontend Data:* Check `FRONTEND_REVALIDATE_URL` & `REVALIDATE_SECRET` match between backend and Next.js `/api/revalidate` and verify `queue:work` is running.
  - *Admin Upload Errors:* Ensure PHP `upload_max_filesize` and `post_max_size` exceed `ZEP_MAX_IMAGE_SIZE_KB` / `ZEP_MAX_VIDEO_SIZE_KB`.
