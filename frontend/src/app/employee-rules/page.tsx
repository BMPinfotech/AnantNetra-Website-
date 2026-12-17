import type { Metadata } from "next";

import {
  normalizePolicySections,
  PolicyDocumentPage,
} from "@/components/brand/PolicyDocumentPage";
import policy from "@/content/policies/employee-rules.json";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Employee Rules & Workplace Policy | AnantNetra",
  description:
    "Read AnantNetra Technologies’ employee terms, workplace rules, privacy, code of conduct, and confidentiality policy.",
  path: "/employee-rules",
  keywords: [
    "Employee Rules",
    "Code of Conduct",
    "Confidentiality Policy",
    "AnantNetra Technologies",
  ],
});

export default function EmployeeRulesPage() {
  const summary =
    policy.sections[0]?.blocks.find((block) => block.type === "paragraph");

  return (
    <PolicyDocumentPage
      eyebrow="AnantNetra · Workplace Policy"
      title={
        <>
          Employee <span className="brand-text-gradient">Rules</span>
        </>
      }
      description="Employee Terms, Privacy, Code of Conduct & Confidentiality Policy"
      summaryTitle="Employee Terms & Workplace Policy"
      summaryText={summary?.text ?? ""}
      effectiveDate="17 December 2026"
      updatedDate="17 December 2026"
      companionLabel="QUANTIQEN Privacy"
      companionHref="/quantiqen-privacy"
      sections={normalizePolicySections(policy.sections)}
    />
  );
}
