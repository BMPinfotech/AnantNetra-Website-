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

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: metadataTitle,
  description:
    "AnantNetra Technologies builds AI-powered products, cybersecurity solutions and scalable digital systems that help businesses solve complex challenges and operate with confidence.",
  applicationName: site.name,
  authors: [{ name: site.legalName }],
  creator: site.legalName,
  publisher: site.legalName,
  icons: {
    icon: "/favicon.png",
  },
  alternates: {
    canonical: site.url,
  },
  openGraph: {
    title: metadataTitle,
    description:
      "AnantNetra Technologies builds AI-powered products, cybersecurity solutions and scalable digital systems that help businesses solve complex challenges and operate with confidence.",
    url: site.url,
    siteName: site.name,
    images: [
      {
        url: "/logo.WebP",
        width: 1024,
        height: 1024,
        alt: `${site.name} logo`,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: metadataTitle,
    description:
      "AnantNetra Technologies builds AI-powered products, cybersecurity solutions and scalable digital systems that help businesses solve complex challenges and operate with confidence.",
    images: ["/logo.WebP"],
  },
  keywords: [
    "AnantNetra Technologies",
    "Artificial Intelligence Solutions",
    "Cybersecurity Solutions",
    "Security Decision Infrastructure",
    "Security API",
    "AI Product Development",
    "Technology Consulting",
    "Software Engineering",
  ],
  robots: {
    index: true,
    follow: true,
  },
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
