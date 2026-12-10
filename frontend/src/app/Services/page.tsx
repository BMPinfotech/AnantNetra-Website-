import type { Metadata } from "next";
import Link from "next/link";
import React from "react";
import { Rocket } from "lucide-react";

import { buildMetadata } from "@/lib/metadata";
import { ContactModalTrigger } from "@/app/components/ContactModal";
import { MotionFloat, MotionReveal } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = buildMetadata({
  title: "Services | AnantNetra Technologies",
  description:
    "Explore AnantNetra Technologies services across cybersecurity, technology consulting, and business consulting. More service details are coming soon.",
  path: "/Services",
  keywords: [
    "AnantNetra Technologies services",
    "Cybersecurity Solutions",
    "Technology Consulting",
    "Business Consulting",
  ],
});

export default function Page() {
  return (
    <div className="bg-brand-ink text-brand-text pt-24 pb-12 min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <MotionReveal className="flex flex-col items-center">
        <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4 text-brand-text flex items-center justify-center gap-3 flex-wrap">
          <span>Coming Soon</span>
          <MotionFloat distance={4} duration={3}>
            <span className="inline-flex rounded-full border border-brand-accent/35 bg-brand-accent/15 p-2.5 text-brand-accent shadow-[0_0_24px_-6px_rgba(244,123,53,0.4)]">
              <Rocket className="size-7" aria-hidden="true" />
            </span>
          </MotionFloat>
        </h1>

        <p className="brand-prose max-w-xl mb-6">
          We’re working hard to bring you something amazing.
          This service will be available very soon.
        </p>

        <div className="text-sm text-brand-muted mb-8">
          Stay tuned for updates.
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
          <Link href="/quantiqen" className="text-brand-accent hover:text-brand-text underline-offset-4 hover:underline transition-colors">
            QUANTIQEN
          </Link>
          <span className="text-brand-muted">•</span>
          <Link href="/netrasecure-ai" className="text-brand-accent hover:text-brand-text underline-offset-4 hover:underline transition-colors">
            NetraSecure AI
          </Link>
          <span className="text-brand-muted">•</span>
          <Link href="/about-us" className="text-brand-accent hover:text-brand-text underline-offset-4 hover:underline transition-colors">
            About Us
          </Link>
          <span className="text-brand-muted">•</span>
          <ContactModalTrigger className="text-brand-accent hover:text-brand-text underline-offset-4 hover:underline transition-colors">
            Contact
          </ContactModalTrigger>
        </div>
      </MotionReveal>
    </div>
  );
}
