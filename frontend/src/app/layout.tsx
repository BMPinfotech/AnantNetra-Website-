import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Manrope } from "next/font/google";
import Script from "next/script";

import { site } from "@/lib/site";

import "./globals.css";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { GlobalCursorGlow } from "@/components/motion/GlobalCursorGlow";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import ClientNavbar from "@/components/layout/Navbar";
import { ContactModalProvider } from "@/components/common/ContactModal";
import LayoutFooter from "@/components/layout/LayoutFooter";
import { Chatbot } from "@/components/layout/DynamicChatbot";
import { InitialPageLoader } from "@/components/brand/InitialPageLoader";
import { SanityLive } from "@/sanity/lib/live";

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
        url: "/images/brand/logo.webp",
        width: 1200,
        height: 630,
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
    images: ["/images/brand/logo.webp"],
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
          <InitialPageLoader />
          <MotionProvider>
            <GlobalCursorGlow />
            <SmoothScrollProvider />
            <ContactModalProvider>
              <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-brand-ink"
              >
                Skip to content
              </a>

              <ClientNavbar />
              <Chatbot />

              <main id="main-content">{children}</main>

              <LayoutFooter />
            </ContactModalProvider>
          </MotionProvider>

          <Script
            strategy="lazyOnload"
            src="https://www.googletagmanager.com/gtag/js?id=G-LTLXFVJJB9"
          />

          <Script id="google-analytics" strategy="lazyOnload">
            {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-LTLXFVJJB9');
          gtag('config', 'AW-18410037235');
        `}
          </Script>
        </ThemeProvider>
        <SanityLive />
      </body>
    </html>
  );
}
