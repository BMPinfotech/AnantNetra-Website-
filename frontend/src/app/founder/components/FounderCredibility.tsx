import { BookOpen, Code2, GraduationCap, Users } from "lucide-react";

import { Section } from "@/components/brand/Section";
import { SectionHeader } from "@/components/brand/SectionHeader";

import { founderProfile } from "../founder.data";

export function FounderCredibility() {
  const { credibility } = founderProfile;

  return (
    <Section id="profile" tone="dark" className="border-t border-line-dark">
      <SectionHeader
        align="left"
        eyebrow={credibility.eyebrow}
        title={credibility.heading}
      />

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-2xl border border-line-dark bg-brand-surface/55 p-5">
          <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-accent">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            <span>Education</span>
          </div>
          <p className="mt-3 text-sm font-medium text-brand-text">
            {credibility.education}
          </p>
        </div>

        <div className="rounded-2xl border border-line-dark bg-brand-surface/55 p-5">
          <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-lavender">
            <Users className="h-4 w-4" aria-hidden="true" />
            <span>Leadership &amp; Activities</span>
          </div>
          <p className="mt-3 text-sm font-medium text-brand-text">
            {credibility.leadership}
          </p>
        </div>

        <div className="rounded-2xl border border-line-dark bg-brand-surface/55 p-5">
          <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-accent">
            <Code2 className="h-4 w-4" aria-hidden="true" />
            <span>Technical Interests</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-brand-muted">
            {credibility.technicalInterests}
          </p>
        </div>
      </div>

      <div className="mt-5 rounded-2xl border border-line-dark bg-brand-surface/55 p-6">
        <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-lavender">
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          <span>Experience &amp; Participation</span>
        </div>
        <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {credibility.workAndParticipation.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-brand-muted"
            >
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-accent"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
