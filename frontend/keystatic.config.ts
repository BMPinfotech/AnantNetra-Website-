import {
  collection,
  config,
  fields,
  singleton,
} from "@keystatic/core";

function getGitHubRepo() {
  const [owner, name, ...extra] = (
    process.env.KEYSTATIC_GITHUB_REPO ?? "BMPinfotech/AnantNetra-Website-"
  ).split("/");
  if (!owner || !name || extra.length) {
    throw new Error("KEYSTATIC_GITHUB_REPO must use the owner/repository format.");
  }
  return { owner, name };
}

const storage =
  process.env.NODE_ENV === "development"
    ? ({ kind: "local" } as const)
    : ({
        kind: "github",
        repo: getGitHubRepo(),
      } as const);

export default config({
  storage,
  ui: {
    brand: {
      name: "AnantNetra Content",
    },
    navigation: {
      "Press & Newsroom": ["pressReleases"],
      "Knowledge Base": ["knowledgeBase", "knowledgeBaseSettings"],
      "Research": ["whitepapers"],
    },
  },
  collections: {
    pressReleases: collection({
      label: "Press Releases",
      path: "frontend/content/press/*",
      format: "json",
      slugField: "slug",
      columns: ["title", "category", "date", "published"],
      schema: {
        slug: fields.slug({
          name: { label: "Release name" },
          slug: { label: "URL slug" },
        }),
        title: fields.text({
          label: "Title",
          validation: { isRequired: true },
        }),
        summary: fields.text({
          label: "Summary",
          multiline: true,
        }),
        category: fields.select({
          label: "Category",
          options: [
            { label: "Company News", value: "Company News" },
            { label: "Product Announcement", value: "Product Announcement" },
            { label: "Media Coverage", value: "Media Coverage" },
            { label: "Partnership", value: "Partnership" },
          ],
          defaultValue: "Company News",
        }),
        date: fields.date({
          label: "Publication date",
          validation: { isRequired: true },
        }),
        published: fields.checkbox({
          label: "Publish on site",
          description:
            "Published releases appear on /press. Drafts stay hidden from visitors.",
          defaultValue: true,
        }),
        body: fields.document({
          label: "Release content",
          formatting: true,
          links: true,
          dividers: true,
          tables: true,
        }),
      },
    }),
    knowledgeBase: collection({
      label: "Knowledge Base Articles",
      path: "frontend/content/knowledge-base/*",
      format: "json",
      slugField: "slug",
      columns: ["heading", "category", "updatedAt", "published"],
      schema: {
        slug: fields.slug({
          name: { label: "Article name" },
          slug: { label: "URL slug" },
        }),
        heading: fields.text({
          label: "Heading",
          validation: { isRequired: true },
        }),
        category: fields.text({
          label: "Category",
          validation: { isRequired: true },
        }),
        updatedAt: fields.date({
          label: "Last updated",
          validation: { isRequired: true },
        }),
        readTime: fields.text({ label: "Estimated reading time" }),
        description: fields.text({
          label: "Description",
          multiline: true,
          validation: { isRequired: true },
        }),
        published: fields.checkbox({
          label: "Published",
          defaultValue: true,
        }),
        order: fields.integer({
          label: "Display order",
          defaultValue: 0,
        }),
        keyTakeaways: fields.array(fields.text({ label: "Takeaway" }), {
          label: "Key takeaways",
        }),
        sections: fields.array(
          fields.object({
            title: fields.text({ label: "Section heading" }),
            body: fields.text({
              label: "Section content",
              multiline: true,
            }),
            tableHeaders: fields.array(fields.text({ label: "Column heading" }), {
              label: "Table headings",
            }),
            tableRows: fields.array(
              fields.array(fields.text({ label: "Cell" }), {
                label: "Row cells",
              }),
              { label: "Table rows" },
            ),
          }),
          { label: "Article sections", itemLabel: (props) => props.fields.title.value },
        ),
      },
    }),
    whitepapers: collection({
      label: "Whitepapers",
      path: "frontend/content/whitepapers/*",
      format: "json",
      slugField: "slug",
      columns: ["title", "category", "publishedAt", "published"],
      schema: {
        slug: fields.slug({
          name: { label: "Whitepaper name" },
          slug: { label: "URL slug" },
        }),
        title: fields.text({
          label: "Title",
          validation: { isRequired: true },
        }),
        category: fields.select({
          label: "Category",
          options: [
            { label: "Artificial Intelligence", value: "Artificial Intelligence" },
            { label: "Cybersecurity", value: "Cybersecurity" },
            { label: "Data Protection", value: "Data Protection" },
            { label: "Technology", value: "Technology" },
          ],
          defaultValue: "Cybersecurity",
        }),
        summary: fields.text({
          label: "Summary",
          multiline: true,
          validation: { isRequired: true },
        }),
        publishedAt: fields.date({
          label: "Publication date",
          validation: { isRequired: true },
        }),
        published: fields.checkbox({
          label: "Publish on site",
          description:
            "Published whitepapers appear on /whitepapers. Drafts stay hidden from visitors.",
          defaultValue: true,
        }),
        coverImage: fields.image({
          label: "Whitepaper card image",
          directory: "frontend/public/whitepapers/covers",
          publicPath: "/whitepapers/covers",
          description: "Optional image displayed on the whitepaper listing card.",
        }),
        pdf: fields.file({
          label: "PDF document",
          directory: "frontend/public/whitepapers",
          publicPath: "/whitepapers",
          description: "Upload the PDF that visitors can preview and download.",
          validation: { isRequired: true },
        }),
      },
    }),
  },
  singletons: {
    knowledgeBaseSettings: singleton({
      label: "Knowledge Base Landing Page",
      path: "frontend/content/knowledge-base-settings",
      format: "json",
      schema: {
        eyebrow: fields.text({ label: "Eyebrow" }),
        title: fields.text({ label: "Title" }),
        description: fields.text({
          label: "Description",
          multiline: true,
        }),
      },
    }),
  },
});
