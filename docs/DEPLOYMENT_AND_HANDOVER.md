# Publishing and editing the ZEP Construction website

## Publish to Hostinger

You need Node.js 22 or newer on your computer. Any Hostinger web hosting plan works.

The domain `https://zepconstruction.in` is set as `SITE_URL` in `src/lib/constants.js`.

1. **Build.**

   ```bash
   npm install
   npm run build:zip
   ```

   This creates `hostinger-upload.zip`.

2. **Upload.** In hPanel open **Files → File Manager → public_html**. Delete the old website files, upload the zip and extract it there, then delete the zip. `index.html` must sit directly in `public_html`, not in a subfolder.

3. **Turn on HTTPS.** In hPanel open **Security → SSL**, install the free certificate and enable **Force HTTPS**.

4. **Check** `/about`, `/videos`, `/en` and `/sitemap.xml` on the live domain.

Repeat steps 1 and 2 after every change.

## Get found on Google

The website has a page for Karad (`/construction-company-in-karad`), titles and descriptions per page, structured data and a sitemap. These steps happen outside the website and matter most for local searches:

1. **Google Business Profile** (business.google.com): create and verify the listing with the same name and phone number as the website, choose a construction category, set Karad as the service area, and add site photos.
2. **Google Search Console** (search.google.com/search-console): add `zepconstruction.in`, verify it through DNS, and submit `https://zepconstruction.in/sitemap.xml`.
3. **Reviews:** ask each real customer for a Google review after handover, and reply to every one.
4. **Keep adding real work:** new projects with photos and their location, and short articles, in Marathi first.
5. **Office address:** the city is set to Karad. Enter the street address as `address` in `zepContact` in `src/data/zep.js`. It then appears on the website and in the data Google reads.

## If something looks wrong

| Problem | Fix |
|---|---|
| Home page works, other pages show 404 | `.htaccess` is missing from `public_html`. It is a hidden file: turn on "show hidden files" in File Manager, and upload the zip rather than selected files. |
| Page is blank or has no styling | The files are in a subfolder. Move them directly into `public_html`. |
| Old version still shows | Clear the cache in hPanel, then reload the page. |

## Edit the content

| To change | Edit |
|---|---|
| Any English or Marathi text | `messages/en.json` and `messages/mr.json` (same keys in both) |
| Phone, WhatsApp, email, address | `zepContact` in `src/data/zep.js` |
| Projects | `src/data/mock/projects.js`, and their texts under `projects.items` in `messages/` |
| Gallery, blog posts, job openings, certifications | `src/data/site-content.js` |
| Numbers on the home page | `src/data/hero-stats.config.js` |

Values in square brackets, such as `[OFFICIAL_EMAIL]`, are placeholders. The website hides them until a real value is entered.

Put new photos in `public/images/` and run `npm run images`. Videos go in `public/media/`.
