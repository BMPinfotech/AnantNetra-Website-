"use client";

import type { ReactNode } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";

import { InitialPageLoader } from "@/components/brand/InitialPageLoader";
import { ContactModalProvider } from "@/components/common/ContactModal";
import { GlobalCursorGlow } from "@/components/motion/GlobalCursorGlow";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { Chatbot } from "@/components/layout/DynamicChatbot";
import ClientNavbar from "@/components/layout/Navbar";

interface SiteChromeProps {
  children: ReactNode;
  footer: ReactNode;
  live: ReactNode;
}

export function SiteChrome({ children, footer, live }: SiteChromeProps) {
  const pathname = usePathname();
  const isKeystaticRoute = pathname === "/keystatic" || pathname?.startsWith("/keystatic/");

  if (isKeystaticRoute) return <>{children}</>;

  return (
    <>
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
          {footer}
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
      {live}
    </>
  );
}
