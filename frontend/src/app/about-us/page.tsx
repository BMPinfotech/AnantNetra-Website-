import type { Metadata } from "next";

import { site } from "@/lib/site";

import { AboutClosingCtaSection } from "./components/AboutClosingCtaSection";
import { AboutFounderSection } from "./components/AboutFounderSection";
import { AboutHeroSection } from "./components/AboutHeroSection";
import { OurProductsSection } from "./components/OurProductsSection";
import { OurStorySection } from "./components/OurStorySection";
import { WhatWeDoSection } from "./components/WhatWeDoSection";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "About AnantNetra Technologies | AI & Cybersecurity Company in India",
  description:
    "Learn about AnantNetra Technologies, an India-based AI and cybersecurity company founded in 2026, building QUANTIQEN Security Decision Infrastructure and developing NetraSecure AI.",
  alternates: {
    canonical: "https://anantnetra.com/about-us",
  },
  keywords: [
    "AnantNetra Technologies",
    "AI and cybersecurity company in India",
    "Cybersecurity technology company",
    "Security Decision Infrastructure",
    "QUANTIQEN",
    "AI product development company",
    "Cybersecurity solutions for businesses",
    "Technology company in Jaipur",
    "NetraSecure AI",
  ],
  openGraph: {
    title: "About AnantNetra | Building Practical AI & Cybersecurity Technology",
    description:
      "We are AnantNetra Technologies. Founded in 2026, we build practical technology across AI, cybersecurity, and software development.",
    url: "https://anantnetra.com/about-us",
    siteName: site.name,
    images: [
      {
        url: "/images/brand/logo.webp",
        width: 1200,
        height: 630,
        alt: "AnantNetra Technologies company introduction",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About AnantNetra | Building Practical AI & Cybersecurity Technology",
    description:
      "We are AnantNetra Technologies. Founded in 2026, we build practical technology across AI, cybersecurity, and software development.",
    images: ["/images/brand/logo.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://anantnetra.com/#organization",
      name: "AnantNetra Technologies Private Limited",
      url: "https://anantnetra.com/",
      logo: "https://anantnetra.com/images/brand/logo.webp",
      description:
        "An India-based technology company working across artificial intelligence, cybersecurity, and software development.",
      foundingDate: "2026",
      founder: {
        "@id": "https://anantnetra.com/founder#parth-vyas",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Jaipur",
        addressRegion: "Rajasthan",
        addressCountry: "IN",
      },
      email: "parth@anantnetra.com",
      telephone: site.phone,
      sameAs: [
        site.social.linkedin,
        site.social.instagram,
        site.social.x,
        site.social.youtube,
      ],
    },
    {
      "@type": "Person",
      "@id": "https://anantnetra.com/founder#parth-vyas",
      name: "Parth Vyas",
      jobTitle: "Founder & CTO",
      url: "https://anantnetra.com/founder",
      image: "https://anantnetra.com/images/founder/parth-vyas-founder-anantnetra.webp",
      worksFor: {
        "@id": "https://anantnetra.com/#organization",
      },
      sameAs: ["https://www.linkedin.com/in/parth-vyas-769b06206/"],
    },
    {
      "@type": "AboutPage",
      "@id": "https://anantnetra.com/about-us#about",
      url: "https://anantnetra.com/about-us",
      name: "About AnantNetra Technologies",
      isPartOf: {
        "@id": "https://anantnetra.com/#website",
      },
      about: {
        "@id": "https://anantnetra.com/#organization",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://anantnetra.com/#website",
      url: "https://anantnetra.com/",
      name: "AnantNetra Technologies",
    },
  ],
};

export default function AboutUsPage() {
  return (
    <div className="relative overflow-x-clip bg-brand-ink text-brand-text">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div
        aria-hidden="true"
        className="brand-grid-pattern pointer-events-none absolute inset-0 z-0 opacity-[0.14]"
      />

      <div className="relative z-10">
        <AboutHeroSection />
        <OurStorySection />
        <WhatWeDoSection />
        <OurProductsSection />
        <AboutFounderSection />
        <AboutClosingCtaSection />
      </div>
    </div>
  );
}
