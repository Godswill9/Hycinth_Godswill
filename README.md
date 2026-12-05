# Hycinth God'swill — portfolio

Vite + React + TypeScript + Tailwind v4 + Framer Motion. Prerendered to static HTML at build time; the contact form posts to one serverless function.

## Develop
```
npm install
npm run dev          # site at http://localhost:5173 (contact form works too once .env has SMTP_PASS)
npm run build        # type-check, build, prerender → dist/
node --experimental-strip-types scripts/contact.test.ts   # contact validation checks
```

## Edit content
All text lives in `src/data.ts`. CV file: `public/Hycinth-Godswill-CV.pdf`.

## Deploy (Render web service)
1. Push this folder to a GitHub repo. On Render: New → Web Service → pick the repo.
   Build command: `npm install && npm run build` · Start command: `npm start` (Node 22.6+).
2. Service → Environment: add the values from `.env.example`.
   For Gmail, `SMTP_PASS` must be an App Password (needs 2-step verification on).
3. In `index.html`, replace `https://hycinth-godswill.vercel.app` with your Render URL (e.g. `https://<name>.onrender.com`) in the canonical, og:url, og:image and twitter:image tags, or WhatsApp/LinkedIn previews won't show the image.
4. Check the link preview at https://www.linkedin.com/post-inspector/
