import type { Metadata } from "next";

import {
  createBreadcrumbList,
  createOrganizationSchema,
  JsonLd,
} from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Events, Webinars & Startup Meetups | AnantNetra Technologies",
  description:
    "Explore AnantNetra Technologies events, startup networking meetups in Jaipur, AI webinars, cloud workshops, and cybersecurity community sessions.",
  path: "/events",
  keywords: [
    "AnantNetra Technologies events",
    "Jaipur startup networking meetup",
    "Cybersecurity events India",
    "AI webinars India",
    "Cloud migration workshop",
    "Technology workshops Jaipur",
    "Founder networking Jaipur",
  ],
});

const siteBase = site.url.replace(/\/+$/, "");
const eventsUrl = `${siteBase}/events`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    createOrganizationSchema(),
    {
      "@type": "CollectionPage",
      "@id": `${eventsUrl}#webpage`,
      url: eventsUrl,
      name: "Events | AnantNetra Technologies",
      description:
        "Upcoming events, meetups, webinars, and workshops by AnantNetra Technologies.",
      isPartOf: { "@id": `${siteBase}/#website` },
    },
    createBreadcrumbList([
      { name: "Home", url: `${siteBase}/` },
      { name: "Events", url: eventsUrl },
    ]),
    {
      "@type": "Event",
      name: "Jaipur Startup Networking Meetup",
      description:
        "Connect with founders, entrepreneurs, and business owners in Jaipur to exchange ideas and build meaningful relationships.",
      startDate: "2026-08-15T17:00:00+05:30",
      endDate: "2026-08-15T20:00:00+05:30",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      location: {
        "@type": "Place",
        name: "Jaipur",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Jaipur",
          addressRegion: "Rajasthan",
          addressCountry: "IN",
        },
      },
      organizer: { "@id": `${siteBase}/#organization` },
      image: `${siteBase}/event/jaipur.webp`,
      url: eventsUrl,
    },
  ],
};

export default function EventsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <JsonLd data={structuredData} />
      {children}
    </>
  );
}
