import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const cspHeader = `
  default-src 'self';
  script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://sanity-cdn.com https://core.sanity-cdn.com https://modules.sanity-cdn.com${process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : ''};
  style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://sanity-cdn.com https://modules.sanity-cdn.com;
  img-src 'self' blob: data: https://www.google-analytics.com https://www.googletagmanager.com https://images.unsplash.com https://i.pinimg.com https://upload.wikimedia.org https://cdn.simpleicons.org https://ui-avatars.com https://i.pravatar.cc https://cdn.sanity.io;
  font-src 'self' data: https://fonts.gstatic.com https://sanity-cdn.com https://studio-static.sanity.io;
  connect-src 'self' https: https://www.google-analytics.com https://analytics.google.com https://www.googletagmanager.com${process.env.NODE_ENV === 'development' ? ' ws: http:' : ''};
  worker-src 'self' blob:;
  object-src 'none';
  base-uri 'self';
  form-action 'self';
  frame-ancestors 'self' https://*.sanity.io;
  upgrade-insecure-requests;
`
    .replace(/\s{2,}/g, ' ')
    .trim();

/** @type {import('next').NextConfig} */
const nextConfig = {
    outputFileTracingRoot: projectRoot,
    transpilePackages: ['@react-three/fiber', 'three'],
    // ESM-only server SDK: load it from node_modules at runtime instead of
    // bundling it. This also keeps it structurally out of client bundles.
    
    serverExternalPackages: ['@quantiqen/sdk'],
    images: {
        formats: ['image/avif', 'image/webp'],
        deviceSizes: [640, 750, 828, 1080, 1200, 1920],
        remotePatterns: [
            { protocol: 'https', hostname: 'images.unsplash.com' },
            { protocol: 'https', hostname: 'i.pinimg.com' },
            { protocol: 'https', hostname: 'upload.wikimedia.org' },
            { protocol: 'https', hostname: 'cdn.simpleicons.org' },
            { protocol: 'https', hostname: 'ui-avatars.com' },
            { protocol: 'https', hostname: 'i.pravatar.cc' },
            { protocol: 'https', hostname: 'cdn.sanity.io' },
        ],
    },
    experimental: {
        // `optimizeCss` requires the optional `critters` package, which is not
        // installed. Enabling it in dev makes every page render 500; keep the
        // production optimization while leaving local dev dependency-free.
        optimizeCss: process.env.NODE_ENV === 'production',
        optimizePackageImports: ['lucide-react', 'framer-motion', 'react-icons', '@tabler/icons-react'],
    },
    // The QUANTIQEN SDK is Node-only (it imports `node:crypto`). Next compiles
    // `instrumentation.ts` for the Edge runtime too; alias the SDK to an empty
    // module there so the Edge compilation never tries to resolve Node builtins.
    // The runtime guard in `src/instrumentation.ts` prevents execution anyway.
    webpack: (config, { isServer, nextRuntime }) => {
        if (!isServer || nextRuntime === 'edge') {
            config.resolve = config.resolve || {};
            config.resolve.alias = {
                ...(config.resolve.alias || {}),
                '@quantiqen/sdk': false,
            };
        }
        return config;
    },
    async headers() {
        return [
            {
                source: '/(.*)',
                headers: [
                    {
                        key: 'Content-Security-Policy',
                        value: cspHeader,
                    },
                ],
            },
            {
                source: '/:path*.(webp|WebP|avif|png|jpg|jpeg|svg|webm|WebM|mp4)',
                headers: [
                    {
                        key: 'Cache-Control',
                        value: 'public, max-age=86400, stale-while-revalidate=604800',
                    },
                ],
            },
        ];
    },
    async rewrites() {
        const studioUrl =
            process.env.NODE_ENV === 'development'
                ? 'http://localhost:3333'
                : process.env.SANITY_STUDIO_DEPLOYMENT_URL?.replace(/\/+$/, '');

        if (!studioUrl) return [];

        return [
            {
                source: '/studio',
                destination: `${studioUrl}/studio/`,
            },
            {
                source: '/studio/:path*',
                destination: `${studioUrl}/studio/:path*`,
            },
        ];
    },
    async redirects() {
        return [
            {
                source: '/keystatic',
                destination: '/studio',
                permanent: true,
            },
            {
                source: '/keystatic/:path*',
                destination: '/studio/:path*',
                permanent: true,
            },
            {
                source: '/Services/IT-consult',
                destination: '/services/it-consulting',
                permanent: true,
            },
            {
                source: '/Services/Busniessconsult',
                destination: '/services/business-consulting',
                permanent: true,
            },
            {
                source: '/PrivacyPolicy',
                destination: '/privacy-policy',
                permanent: true,
            },
            {
                source: '/netrasecure',
                destination: '/netrasecure-ai',
                permanent: true,
            },
        ];
    },
};


export default nextConfig;