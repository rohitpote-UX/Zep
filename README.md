# ZEP Construction

Website for **ZEP Construction** (Maharashtra, India) in Marathi (`/`, the default) and English (`/en`). Live address: https://zepconstruction.in

Built with **React 19 (JavaScript)**, **Vite**, **Tailwind CSS v4** and **React Router**. It builds to plain static files: no Node.js, PHP or database is needed on the server.

## Run it locally

```bash
npm install
npm run dev
```

Open the address shown in the terminal (normally http://localhost:3000).

## Publish to Hostinger

See [docs/DEPLOYMENT_AND_HANDOVER.md](docs/DEPLOYMENT_AND_HANDOVER.md). In short: run `npm run build:zip`, and extract `hostinger-upload.zip` inside `public_html`.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build in `dist/`, with ready-made HTML for every page |
| `npm run build:zip` | Same, plus `hostinger-upload.zip` for uploading |
| `npm run preview` | Shows the production build locally |
| `npm run images` | Creates smaller versions of photos; run after adding or replacing one |
| `npm run lint` | Code checks |
| `npm run validate:i18n` | Checks that English and Marathi have the same texts |
| `npm run test:e2e` | Browser tests (needs Google Chrome) |

## Where things are

```text
index.html          Page template
messages/           All English and Marathi text (en.json, mr.json)
public/             Images, videos (media/), PDFs and .htaccess for Hostinger
media-source/       Original photos; not part of the website
scripts/            Prerendering, image sizes, text validation
src/
├── main.jsx        Starts the app in the browser
├── entry-server.jsx  Renders pages to HTML during the build
├── App.jsx         Layout shared by all pages
├── routes.jsx      List of pages
├── pages/          One file per page
├── components/     Layout, sections, forms and UI parts
├── data/           Projects, services, gallery, blog, contact details
├── hooks/          React hooks
├── i18n/           Language setup
├── lib/            Content access, SEO, helpers
└── styles/         Tailwind entry and design tokens
```

## Enquiries

There is no server, so the contact and careers forms open WhatsApp with the visitor's details filled in. The number is the first entry of `zepContact.phones` in `src/data/zep.js`.
