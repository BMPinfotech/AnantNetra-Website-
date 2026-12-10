import type { Metadata } from "next";
import React from "react";

import { buildMetadata } from "@/lib/metadata";

import ITConsultancyPage from "./IT-consultancy";

export const metadata: Metadata = buildMetadata({
  title: "Technology Consulting | AnantNetra Technologies",
  description:
    "AnantNetra Technologies offers technology consulting across strategy, engineering, cloud architecture, and scalable digital system delivery.",
  path: "/Services/IT-consult",
  keywords: [
    "Technology Consulting",
    "Software Engineering",
    "Cloud Architecture",
    "AI Product Development",
    "AnantNetra Technologies",
  ],
});

function Page() {
  return (
    <div className='pt-12'>
     <ITConsultancyPage/>
    </div>
  )
}

export default Page