# AnantNetra frontend

This Next.js app includes the website and its server-side API handlers. API
implementation files are in `api/`; the Next.js route handlers expose them at
the existing `/api/chat`, `/api/event-registration`, and `/api/service-enquiry`
URLs. No separate backend server is needed.

## Local development

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

Configure required API and mail credentials in `.env.local`. Never commit this
file or expose server secrets through `NEXT_PUBLIC_*` variables.

The Sanity Studio remains a separate app in `../studio-anantnetra-blog`.
