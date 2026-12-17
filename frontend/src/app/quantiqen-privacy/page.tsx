import type { Metadata } from "next";

import {
  normalizePolicySections,
  PolicyDocumentPage,
} from "@/components/brand/PolicyDocumentPage";
import policy from "@/content/policies/quantiqen-privacy.json";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "QUANTIQEN Privacy Policy & Terms of Service | AnantNetra",
  description:
    "Read the QUANTIQEN Privacy Policy and Terms of Service from AnantNetra Technologies Private Limited.",
  path: "/quantiqen-privacy",
  keywords: ["QUANTIQEN", "Privacy Policy", "Terms of Service"],
});

export default function QuantiqenPrivacyPage() {
  const summary =
    policy.sections[0]?.blocks.find((block) => block.type === "paragraph");

  return (
    <PolicyDocumentPage
      eyebrow="QUANTIQEN · Privacy & Terms"
      title={
        <>
          QUANTIQEN{" "}
          <span className="brand-text-gradient">Privacy Policy</span>
        </>
      }
      description="QUANTIQEN Privacy Policy & Terms of Service"
      summaryTitle="QUANTIQEN Privacy Policy & Terms of Service"
      summaryText={summary?.text ?? ""}
      effectiveDate="17 December 2026"
      updatedDate="17 December 2026"
      companionLabel="Employee Rules"
      companionHref="/employee-rules"
      disableAnimations
      sections={normalizePolicySections(policy.sections)}
    />
  );
}
