"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { AnantNetraLoader } from "@/components/brand/AnantNetraLoader";

const WorldMapSection = dynamic(() => import("./WorldMapSection"), {
  ssr: false,
  loading: () => (
    <section className="w-full py-8 sm:py-10">
      <div className="brand-container">
        <AnantNetraLoader
          variant="inline"
          label="Loading global footprint"
          className="min-h-[18rem]"
        />
      </div>
    </section>
  ),
});

export default function DeferredWorldMap() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = triggerRef.current;
    if (!el || shouldLoad) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "120px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <div ref={triggerRef}>
      {shouldLoad ? (
        <WorldMapSection />
      ) : (
        <section
          id="world-map-section"
          className="w-full py-8 sm:py-10"
        >
          <div className="brand-container">
            <div className="mx-auto mb-8 h-20 max-w-2xl rounded-xl bg-brand-surface/35" />
            <div className="h-72 md:h-[24rem] w-full rounded-3xl border border-line-dark bg-brand-surface/25" />
          </div>
        </section>
      )}
    </div>
  );
}
