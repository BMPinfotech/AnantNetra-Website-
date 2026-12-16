import type { Metadata } from "next";

import HeroSection from "@/components/home/HeroSection";
import HomeContent from "@/components/home/HomeContent";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "AnantNetra Technologies — AI, Cybersecurity & Product Engineering",
  description:
    "AnantNetra Technologies builds AI-powered products, cybersecurity solutions and scalable digital systems that help businesses solve complex challenges and operate with confidence.",
  path: "/",
  keywords: [
    "AnantNetra Technologies",
    "Artificial Intelligence Solutions",
    "Cybersecurity Solutions",
    "Security Decision Infrastructure",
    "AI Product Development",
    "Technology Consulting",
    "Software Engineering",
  ],
});

export default function Page() {
  return (
    <div className="relative overflow-x-clip bg-brand-ink text-brand-text">
      {/* Continuous ambient grid running seamlessly across the entire home page */}
      <div
        aria-hidden="true"
        className="brand-grid-pattern pointer-events-none absolute inset-0 z-0 opacity-[0.14]"
      />
      <div className="relative z-10">
        <HeroSection />
        <HomeContent />
      </div>
    </div>
  );
}
