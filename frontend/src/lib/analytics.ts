"use client";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

export type AnalyticsEventParams = Record<
  string,
  string | number | boolean | undefined
>;

/**
 * Dispatches lightweight analytics events to Google Analytics (gtag / dataLayer)
 * without throwing when analytics scripts are blocked or not yet loaded.
 */
export function trackEvent(
  eventName: string,
  params: AnalyticsEventParams = {},
) {
  if (typeof window === "undefined") return;

  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params);
      return;
    }

    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: eventName, ...params });
    }
  } catch {
    // Never break user interactions if analytics fails.
  }
}

export function trackCtaClick(
  ctaLabel: string,
  servicePage: string,
  destination?: string,
) {
  trackEvent("service_cta_click", {
    cta_label: ctaLabel,
    service_page: servicePage,
    destination: destination || "enquiry_form",
  });
}

export function trackEnquirySubmission(
  servicePage: string,
  serviceRequired: string,
) {
  trackEvent("service_enquiry_submit", {
    service_page: servicePage,
    service_required: serviceRequired,
  });
}
