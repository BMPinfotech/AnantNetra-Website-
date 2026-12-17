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

## Press and Knowledge Base content

Press releases, Knowledge Base articles, and Whitepapers are managed in
Keystatic at `/keystatic`. In local development, Keystatic uses local file
storage:

```powershell
cd frontend
npm run dev
```

Open `http://localhost:3000/keystatic` to edit content. Changes are saved under
`frontend/content/`; the existing Knowledge Base guides have been migrated
there.
New press releases are published by default; turn off **Publish on site** to
keep a release as a draft. Only published releases appear at `/press`.
Press releases and Knowledge Base content are read from the public GitHub
repository at runtime and cached for up to five minutes. Content-only changes
to these sections skip a Vercel build; code changes still deploy normally.
This requires the Vercel project root directory to be `frontend`.
To publish a Whitepaper, add it in the Whitepapers collection, upload its PDF,
optionally add a card image, and keep **Publish on site** enabled. PDFs are
stored in `frontend/public/whitepapers`; card images are stored in
`frontend/public/whitepapers/covers`.

The `/keystatic` route is protected by an email/password login. Set
`KEYSTATIC_ADMIN_EMAIL`, `KEYSTATIC_ADMIN_PASSWORD` (at least 12 characters),
and `KEYSTATIC_ADMIN_SESSION_SECRET` (at least 32 characters) in
`frontend/.env.local`, then restart the dev server. Generate a random session
secret with:

```powershell
node -p "require('node:crypto').randomBytes(32).toString('base64url')"
```

Set these as server-side environment variables in Vercel, separately for
Production and Preview; do not use `NEXT_PUBLIC_*` names or commit the values.
Use a unique production password and session secret rather than copying values
from `.env.example`. The session expires after eight hours, the production
session cookie is Secure and host-only, and the dashboard has a sign-out button.
Before exposing the login publicly, add a Vercel Firewall rate-limit rule for
`POST /api/keystatic-auth/login`, keyed by source IP. For a single-admin
dashboard, 5 requests per minute per IP is a reasonable starting limit; confirm
the rule and duration are supported by the project’s Vercel plan.

Production Keystatic uses GitHub storage for
`BMPinfotech/AnantNetra-Website-`. Install a Keystatic GitHub App with write
access to this repository. For the `anantnetra.com` deployment, configure the
GitHub App Homepage URL as `https://anantnetra.com` and the Callback URL as
`https://anantnetra.com/keystatic/cloud/oauth/callback`. Grant **Contents: Read
and write** and keep **Metadata: Read-only**, then install the app on
`BMPinfotech/AnantNetra-Website-`. Set `KEYSTATIC_GITHUB_CLIENT_ID`,
`KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`, and
`NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` in the deployment environment.
`KEYSTATIC_GITHUB_REPO` can override the default repository. Keep credentials
server-side and never expose them through `NEXT_PUBLIC_*` variables. CMS
changes are committed to the repository and appear on the website after the
deployment completes.

## Production launch checks

Before enabling production traffic:

- Configure the Keystatic GitHub App and admin session variables listed above
  in the production environment. The build can complete without OAuth values,
  but the content editor returns an unavailable response until they are set.
- Configure SMTP credentials for event registration. Configure SMTP or the
  server-side Web3Forms key for service enquiries, and `GEMINI_API_KEY` for
  AI chat. These integrations return an unavailable response when missing.
- If contact or incident-response forms use Web3Forms, configure the
  corresponding `NEXT_PUBLIC_FORM_ACCESS_KEY_*` browser access key. These
  provider-issued form keys are intentionally public, not server secrets.
- Add edge rate limits in the hosting provider for
  `POST /api/keystatic-auth/login`, `POST /api/chat`,
  `POST /api/event-registration`, and `POST /api/service-enquiry`. The app does
  not use process-local rate limits, which would not be reliable across
  serverless instances.
- Run `npm run lint`, `npx tsc --noEmit`, and `npm run build` from `frontend/`
  after setting deployment environment variables.
