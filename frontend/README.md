# AnantNetra frontend

This Next.js app includes the website and its server-side API handlers. API
implementation files are in `api/`; the Next.js route handlers expose them at
the existing `/api/chat`, `/api/event-registration`, and `/api/service-enquiry`
URLs. No separate backend server is needed.

## Local development

```powershell
npm ci
npm run dev
```

Configure required API and mail credentials in `.env.local`. Never commit this
file or expose server secrets through `NEXT_PUBLIC_*` variables.

## Sanity content

The standalone Studio is in `../studio-anantnetra-blog`. Its navigation has
separate sections for Blog, Press & Newsroom, Knowledge Base articles, and
Research whitepapers. The Knowledge Base landing-page copy remains in the
frontend; its articles are managed in Sanity.

Run the Studio separately:

```powershell
cd ..\studio-anantnetra-blog
npm ci
npm run dev
```

The website reads published Sanity content for `/blog`, `/press`,
`/knowledge-base`, and `/whitepapers`. Whitepaper PDFs and cover images are
Sanity assets. Published content is publicly readable; keep any token used for
draft previews server-side.

## Production checks

Before deploying, configure the required SMTP, Gemini, and any enabled
Web3Forms credentials in the hosting environment. Configure edge rate limits
for `POST /api/chat`, `POST /api/event-registration`, and
`POST /api/service-enquiry`.

Run `npm run lint`, `npx tsc --noEmit`, and `npm run build` from `frontend/`.
