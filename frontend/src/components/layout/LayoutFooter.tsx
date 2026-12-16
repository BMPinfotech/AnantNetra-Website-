"use client";

import dynamic from "next/dynamic";
import { memo } from "react";
import { usePathname } from "next/navigation";

const Footer = dynamic(() => import("./Footer"));

const HIDE_FOOTER_ROUTES = new Set(["/incident-response"]);

function LayoutFooter() {
  const pathname = usePathname();

  if (pathname && HIDE_FOOTER_ROUTES.has(pathname)) {
    return null;
  }

  return <Footer />;
}

export default memo(LayoutFooter);
