import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Section } from "@/components/brand/Section";
import { SectionHeader } from "@/components/brand/SectionHeader";

import { founderProfile } from "../founder.data";

export function FounderBuildingCompany() {
  const { buildingCompany } = founderProfile;

  return (
    <Section id="building-anantnetra">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <SectionHeader
            align="left"
            eyebrow={buildingCompany.eyebrow}
            title={buildingCompany.heading}
          />
          <div className="mt-5">
            <Link
              href="/about-us"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-accent transition-colors hover:text-brand-text"
            >
              <span>About AnantNetra Technologies</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div className="space-y-4 text-sm leading-relaxed text-brand-muted sm:text-base lg:col-span-7">
          {buildingCompany.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </Section>
  );
}
