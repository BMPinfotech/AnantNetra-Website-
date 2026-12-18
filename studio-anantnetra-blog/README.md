# Sanity Clean Content Studio

## Content sections

The Studio navigation separates Blog, Press & Newsroom, Knowledge Base, and
Research. Knowledge Base contains its articles; its landing-page copy remains
in the frontend. Research contains whitepapers. The corresponding document
schemas are defined in `schemaTypes/`.

## Deploy on Vercel

Create a Vercel project for this folder with:

- Root directory: `studio-anantnetra-blog`
- Install command: `npm ci`
- Build command: `npm run build`
- Output directory: `dist`

Set `SANITY_STUDIO_PREVIEW_URL=https://anantnetra.com` in the Studio project's Vercel environment variables.

To serve the Studio at `https://anantnetra.com/studio`, set
`SANITY_STUDIO_DEPLOYMENT_URL` in the frontend Vercel project to the Studio
deployment origin, such as `https://your-studio.vercel.app` (without `/studio`).
Redeploy both projects after changing their environment variables.
