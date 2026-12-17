import type { Metadata } from "next";

import {
  normalizePolicySections,
  PolicyDocumentPage,
} from "@/components/brand/PolicyDocumentPage";
import policy from "@/content/policies/company-terms.json";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Terms & Conditions | AnantNetra Technologies",
  description:
    "Read the Terms & Conditions governing access to and use of the AnantNetra Technologies website.",
  path: "/terms",
  keywords: [
    "Terms and Conditions",
    "Terms of Use",
    "AnantNetra Technologies",
    "Website Terms",
  ],
});

export default function TermsAndConditionsPage() {
  const summary = policy.sections[0]?.blocks.find(
    (block) => block.type === "paragraph",
  );

  return (
    <PolicyDocumentPage
      eyebrow="Legal · Terms of Use"
      title={
        <>
          Terms &amp;{" "}
          <span className="brand-text-gradient">Conditions</span>
        </>
      }
      description="Terms governing general access to and use of the AnantNetra Technologies website."
      summaryTitle="Terms & Conditions"
      summaryText={summary?.text ?? ""}
      effectiveDate="17 December 2026"
      updatedDate="17 December 2026"
      companionLabel="Read Privacy Policy"
      companionHref="/privacy-policy"
      sections={normalizePolicySections(policy.sections)}
    />
  );
}
