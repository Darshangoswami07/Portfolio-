# Darshan Goswami — Full Stack Developer | MERN Stack Developer Portfolio

A responsive portfolio built with **Next.js 15 (App Router)**, **React 19**, **TypeScript** and **Tailwind CSS v4**. It includes an AI assistant, appointment requests, and a private `/admin` area for managing the public CV.

**Live:** https://portfolio-rouge-ten-ric6b2uei5.vercel.app

## Features

- Short hero with Projects / CV / Contact actions
- About, Experience, Education, Certifications & Training, Skills and Projects sections
- Project cards with problem, contribution, tech stack and verified links
- Public Resume card with View Resume / Download CV (no login) and compact preview
- Private `/admin` CV manager (login, upload, replace, preview, confirmed removal, logout)
- Public View / Download CV buttons that always use the latest stored PDF, with "Last updated"
- AI assistant, appointment form, contact links
- SEO metadata, Open Graph / Twitter previews, sitemap and robots
- Dark/light theme, keyboard-accessible navigation and responsive layouts

## Stack

Next.js 15 · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion · Vercel Blob · Prisma/Postgres · Nodemailer · Twilio · AI SDK

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in the values you need
npm run dev
```

Open http://localhost:3000. To exercise the CV manager locally without a Blob token, set `CV_STORE=memory` in `.env.local` (dev only). This uses an in-memory store that resets on restart; production always uses Vercel Blob.

```bash
npm run build
npm start
```

## Environment variables

Add these in **Vercel → Project → Settings → Environment Variables** (and in `.env.local` for local development). Never commit real values.

### CV manager (required for upload / delete)

| Variable | Purpose |
| --- | --- |
| `ADMIN_PASSWORD` | Password for `/admin/login` |
| `ADMIN_SESSION_SECRET` | Random string (16+ characters) used to sign the admin session cookie |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob store read/write token; files are stored there persistently |
| `NEXT_PUBLIC_SITE_URL` | Public site URL for canonical URLs, sitemap and social previews |

### Creating your admin password

`ADMIN_PASSWORD` is the single password for `/admin/login` (and the **Admin login** link in the Resume card). Choose a long, unique password from a password manager, or generate one in PowerShell:

```powershell
[Convert]::ToBase64String((1..24 | ForEach-Object { Get-Random -Max 256 }) -as [byte[]])
```

Generate `ADMIN_SESSION_SECRET` separately in the same way (it must be at least 16 characters). Store both only in `.env.local` and in Vercel — never commit them; `.env*` is gitignored.

### Publishing a CV file

The latest CV supplied by email is staged at `assets/cv/Darshan_Giri_Goswami_Professional_CV_Final.pdf`. Once `BLOB_READ_WRITE_TOKEN` is set, publish it with:

```powershell
npm run cv:upload
```

This validates the PDF and 4 MB limit, then overwrites the same Vercel Blob path the site reads. The public View/Download buttons update without a redeploy. You can pass another file: `npm run cv:upload -- path\to\cv.pdf`.

All management happens at `/admin` after login — the public Resume card never shows admin controls. When no Blob token is configured, the site serves the staged PDF above as a read-only published CV; admin uploads/deletes require `BLOB_READ_WRITE_TOKEN` (or `CV_STORE=memory` in local development).

### Optional existing services

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL`, `DIRECT_URL` | Postgres for appointments and AI chat history (or set `USE_MOCK_DB=1`) |
| `EMAIL_USER`, `EMAIL_PASS` | Gmail address and app password for appointment notifications |
| `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_WHATSAPP_FROM`, `TWILIO_FROM`, `ADMIN_WHATSAPP_NUMBER` | SMS/WhatsApp notifications |
| `AI_PROVIDER`, `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `GOOGLE_API_KEY`, `GROQ_API_KEY`, `OPENROUTER_API_KEY`, `OPENROUTER_BASE_URL`, `OPENAI_ORG_ID` | AI assistant providers |

## Deploying to Vercel

1. Push the repo to GitHub and import it in Vercel.
2. Create a Vercel Blob store and add `BLOB_READ_WRITE_TOKEN` to the project environment variables.
3. Set `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET` (also in Vercel).
4. Set `NEXT_PUBLIC_SITE_URL` to the deployed URL, then redeploy.
5. Sign in at `/admin/login` and use the admin panel to upload, replace or delete the CV. Public View Resume / Download CV buttons appear as soon as a file is published.

Server-side rules: mutations require a valid signed session cookie; only `application/pdf` files up to 4 MB are accepted and the PDF signature is checked. Passwords and tokens are never sent to the browser.

## Troubleshooting

If you see `routesManifest.dataRoutes is not iterable`, `Cannot find module for page: /_document` or `ENOENT ... _buildManifest.js.tmp.*`, a dev server and a production build have both written to `.next`. Stop every Next process, clear the cache and run just one mode:

```powershell
Remove-Item -Recurse -Force .next
npm run dev          # or: npm run build; npm start
```

## Notes

- The supplied `https://github.com/Darshangoswami07/PayPilot` code URL currently returns 404 (private or not created). No code button is shown for PayPilot until that repository is public; add it back in `app/data/projects.ts` once available.
- TrackFlow has no public link by request; it appears once in Projects and links back to the freelance role in Experience.
- The HCLTech program is listed as college-facilitated training, not employment.

## Contact

Email: goswamidarshan12345@gmail.com · LinkedIn: https://linkedin.com/in/darshan-goswami-b09137222 · GitHub: https://github.com/Darshangoswami07
