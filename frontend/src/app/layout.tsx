import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Manrope } from "next/font/google";

import { site } from "@/lib/site";

import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import LayoutFooter from "@/components/layout/LayoutFooter";
import { SanityLive } from "@/sanity/lib/live";
import { SiteChrome } from "@/components/layout/SiteChrome";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const metadataTitle = `${site.name} — ${site.positioning}`;
const metadataDescription =
  "AnantNetra Technologies builds AI-powered products, Security Decision Infrastructure (QUANTIQEN), cybersecurity solutions, and scalable digital systems that help businesses solve complex challenges and operate with confidence.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: metadataTitle,
    template: "%s",
  },
  description: metadataDescription,
  applicationName: site.name,
  authors: [{ name: site.legalName, url: `${site.url}/about-us` }],
  creator: site.legalName,
  publisher: site.legalName,
  category: "Technology & Cybersecurity",
  referrer: "origin-when-cross-origin",
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
  manifest: "/manifest.webmanifest",
  alternates: {
    canonical: site.url,
    types: {
      "application/rss+xml": `${site.url}/rss.xml`,
    },
  },
  openGraph: {
    title: metadataTitle,
    description: metadataDescription,
    url: site.url,
    siteName: site.name,
    images: [
      {
        url: "/favicon.png",
        width: 625,
        height: 625,
        alt: `${site.name} logo`,
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: metadataTitle,
    description: metadataDescription,
    site: "@anantnetra_tech",
    creator: "@anantnetra_tech",
    images: ["/favicon.png"],
  },
  keywords: [
    "AnantNetra",
    "AnantNetra Technologies",
    "AnantNetra Technologies Private Limited",
    "QUANTIQEN",
    "NetraSecure AI",
    "Security Decision Infrastructure",
    "Artificial Intelligence Solutions India",
    "Cybersecurity Company India",
    "Cybersecurity Company Jaipur",
    "AI Product Engineering",
    "Vulnerability Assessment and Penetration Testing",
    "Security Risk Scoring API",
    "Technology Consulting India",
    "Software Engineering Company India",
    "Business Consultancy India",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://cdn.jsdelivr.net" />
      </head>
      <body
        className={`${inter.variable} ${manrope.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <SiteChrome footer={<LayoutFooter />} live={<SanityLive />}>
            {children}
          </SiteChrome>
        </ThemeProvider>
      </body>
    </html>
  );
}
