# AnantNetra Blog Studio

This standalone Sanity Studio manages blog content for the Next.js website.
The project ID and `production` dataset are configured in `sanity.config.ts`.

## Local development

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

Set `SANITY_STUDIO_PREVIEW_URL=http://localhost:3000` in `.env.local` while
developing so Presentation Tool previews use the local website.

## Production

The Studio is hosted by Sanity; deploy it from this directory after signing in
to the Sanity CLI and confirming the Studio's hostname:

```powershell
npm run lint
npm run typecheck
npm run build
npm run deploy
```

Set `SANITY_STUDIO_PREVIEW_URL=https://anantnetra.com` for the production Studio
build. The website is deployed separately from `frontend/` to Vercel. Add its
production domain (and any Vercel preview domains used for draft editing) to
the Sanity project's CORS origins. Enable credentials only for origins that
need authenticated draft or Presentation Tool access.

Do not put Sanity tokens in Studio variables or commit local environment files.
The website's optional `SANITY_API_READ_TOKEN` belongs only in Vercel's
server-side environment settings.
