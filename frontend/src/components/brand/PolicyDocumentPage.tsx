import type { ReactNode } from "react";

import {
  LegalDocumentLayout,
  type LegalSectionItem,
} from "@/components/brand/LegalDocumentLayout";

type PolicyContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; ordered: boolean; items: string[] };

type PolicySourceBlock = {
  type: string;
  text?: string;
  ordered?: boolean;
  items?: string[];
};

type PolicySourceSection = {
  number: string;
  title: string;
  blocks: PolicySourceBlock[];
};

type PolicyDocumentPageProps = {
  eyebrow: string;
  title: ReactNode;
  description: string;
  summaryTitle: string;
  summaryText: string;
  effectiveDate: string;
  updatedDate: string;
  companionLabel: string;
  companionHref: string;
  disableAnimations?: boolean;
  sections: {
    number: string;
    title: string;
    blocks: PolicyContentBlock[];
  }[];
};

export function normalizePolicySections(
  sections: PolicySourceSection[],
): PolicyDocumentPageProps["sections"] {
  return sections.map((section) => ({
    number: section.number,
    title: section.title,
    blocks: section.blocks.map((block): PolicyContentBlock => {
      if (block.type === "paragraph" || block.type === "heading") {
        if (typeof block.text !== "string") {
          throw new Error(`Policy ${block.type} block is missing text.`);
        }
        return { type: block.type, text: block.text };
      }

      if (
        block.type === "list" &&
        typeof block.ordered === "boolean" &&
        Array.isArray(block.items) &&
        block.items.every((item) => typeof item === "string")
      ) {
        return { type: "list", ordered: block.ordered, items: block.items };
      }

      throw new Error(`Unsupported policy content block: ${block.type}.`);
    }),
  }));
}

export function PolicyDocumentPage({
  eyebrow,
  title,
  description,
  summaryTitle,
  summaryText,
  effectiveDate,
  updatedDate,
  companionLabel,
  companionHref,
  disableAnimations = false,
  sections,
}: PolicyDocumentPageProps) {
  const legalSections: LegalSectionItem[] = sections.map((section) => ({
    id: `section-${section.number}`,
    number: section.number,
    title: section.title,
    content: (
      <>
        {section.blocks.map((block, index) => {
          const key = `${section.number}-${index}`;
          if (block.type === "heading") {
            return (
              <h3 key={key} className="font-heading font-semibold text-brand-text">
                {block.text}
              </h3>
            );
          }
          if (block.type === "list") {
            const List = block.ordered ? "ol" : "ul";
            return (
              <List
                key={key}
                className={`space-y-2 pl-5 ${
                  block.ordered ? "list-decimal" : "list-disc"
                } marker:text-brand-accent`}
              >
                {block.items.map((item, itemIndex) => (
                  <li key={`${key}-${itemIndex}`}>{item}</li>
                ))}
              </List>
            );
          }
          return <p key={key}>{block.text}</p>;
        })}
      </>
    ),
  }));

  return (
    <LegalDocumentLayout
      eyebrow={eyebrow}
      title={title}
      description={description}
      summaryTitle={summaryTitle}
      summaryText={summaryText}
      companionLabel={companionLabel}
      companionHref={companionHref}
      disableAnimations={disableAnimations}
      highlights={[
        { label: "Effective date", value: effectiveDate },
        { label: "Last updated", value: updatedDate },
      ]}
      sections={legalSections}
    />
  );
}
