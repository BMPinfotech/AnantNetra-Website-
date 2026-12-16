"use client";

import React, { useState } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  Graticule,
} from "react-simple-maps";
import { AnimatePresence, m } from "framer-motion";
import { MapPin } from "lucide-react";

import { Section } from "@/components/brand/Section";
import { SectionHeader } from "@/components/brand/SectionHeader";
import {
  EASE_OUT_EXPO,
  MotionReveal,
} from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

type LocationHub = {
  id: string;
  code: string;
  name: string;
  countryName: string;
  isoId: string;
  region: string;
  role: string;
  focus: string;
  timezone: string;
  coordsLabel: string;
  /** [longitude, latitude] for react-simple-maps */
  coordinates: [number, number];
  /** Projection center [longitude, latitude] and zoom scale */
  mapCenter: [number, number];
  mapScale: number;
  colorHex: string;
};

const locations: LocationHub[] = [
  {
    id: "jaipur",
    code: "JAI",
    name: "Jaipur, India",
    countryName: "India",
    isoId: "356",
    region: "South Asia · Core Hub",
    role: "Global Engineering HQ",
    focus: "(Bhamashah Techno Hub) Sansthan Path, Jhalana Gram, Malviya Nagar, Jaipur, Rajasthan 302017",
    timezone: "IST (UTC+5:30)",
    coordsLabel: "26.85° N, 75.88° E",
    coordinates: [75.8758587, 26.8547146],
    mapCenter: [79.5, 22.5],
    mapScale: 780,
    colorHex: "#f47b35",
  },
  {
    id: "berlin",
    code: "BER",
    name: "Berlin, Germany",
    countryName: "Germany",
    isoId: "276",
    region: "Europe · DACH & EU",
    role: "European Advisory & Research",
    focus: "Zero-trust compliance, enterprise advisory & regional research.",
    timezone: "CET (UTC+1)",
    coordsLabel: "52.52° N, 13.39° E",
    coordinates: [13.3874, 52.5208],
    mapCenter: [10.8, 51.2],
    mapScale: 1650,
    colorHex: "#f5f3f8",
  },
  {
    id: "tokyo",
    code: "TYO",
    name: "Tokyo, Japan",
    countryName: "Japan",
    isoId: "392",
    region: "Asia-Pacific · East Asia",
    role: "APAC Innovation & Partnerships",
    focus: "Strategic ecosystem alliances & high-precision infrastructure.",
    timezone: "JST (UTC+9)",
    coordsLabel: "35.69° N, 139.70° E",
    coordinates: [139.7034, 35.6939],
    mapCenter: [138.0, 36.2],
    mapScale: 1350,
    colorHex: "#9b8bbf",
  },
];

const WorldMapSection = () => {
  const [selectedId, setSelectedId] = useState<string>(locations[0].id);
  const activeHub =
    locations.find((loc) => loc.id === selectedId) ?? locations[0];

  return (
    <Section
      id="world-map-section"
      tone="transparent"
      className="relative overflow-hidden !py-8 sm:!py-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[22rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(244,123,53,0.07)_0%,transparent_70%)]"
      />

      <MotionReveal>
        <SectionHeader
          eyebrow="Global Presence"
          title="Our Growing Footprint"
          description="Building and collaborating across Jaipur, Berlin, and Tokyo to deliver resilient digital infrastructure worldwide."
        />
      </MotionReveal>

      <MotionReveal delay={0.06} className="mt-6 sm:mt-8">
        <div className="relative overflow-hidden rounded-3xl border border-line-dark bg-gradient-to-br from-brand-surface/45 via-brand-surface/15 to-brand-ink/85 backdrop-blur-md">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-accent/45 to-transparent"
          />

          <div className="grid grid-cols-1 items-center divide-y divide-line-dark/70 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Left: Hover-Interactive City List (6 cols) */}
            <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-6">
              <div className="flex items-center justify-between gap-3 pb-4">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-muted">
                  <MapPin
                    className="h-3.5 w-3.5 text-brand-accent"
                    aria-hidden="true"
                  />
                  Global Hubs
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-brand-lavender">
                  Hover a city
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Global hub locations"
                className="divide-y divide-line-dark/60 border-y border-line-dark/60"
              >
                {locations.map((loc) => {
                  const isActive = selectedId === loc.id;
                  return (
                    <div
                      key={loc.id}
                      role="tab"
                      tabIndex={0}
                      aria-selected={isActive}
                      onClick={() => setSelectedId(loc.id)}
                      onMouseEnter={() => setSelectedId(loc.id)}
                      onPointerEnter={() => setSelectedId(loc.id)}
                      onFocus={() => setSelectedId(loc.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedId(loc.id);
                        }
                      }}
                      className={cn(
                        "group relative cursor-default px-3.5 py-4 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-accent",
                        isActive ? "bg-white/[0.035]" : "hover:bg-white/[0.02]",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute left-0 top-0 bottom-0 w-[2px] transition-opacity duration-200",
                          isActive ? "opacity-100" : "opacity-0",
                        )}
                        style={{ backgroundColor: loc.colorHex }}
                      />

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span
                            className="h-2 w-2 rounded-full transition-transform duration-200 group-hover:scale-125"
                            style={{ backgroundColor: loc.colorHex }}
                          />
                          <h3
                            className={cn(
                              "font-heading text-base sm:text-lg font-semibold transition-colors",
                              isActive
                                ? "text-brand-text"
                                : "text-brand-muted group-hover:text-brand-text",
                            )}
                          >
                            {loc.name}
                          </h3>
                        </div>

                        <span className="rounded-full border border-line-dark/80 bg-brand-ink/60 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-brand-muted">
                          {loc.code} · {loc.timezone}
                        </span>
                      </div>

                      <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 pl-4.5 text-xs">
                        <span
                          className="font-medium"
                          style={{
                            color: isActive ? loc.colorHex : undefined,
                          }}
                        >
                          {loc.role}
                        </span>
                        <span className="font-mono text-[10px] text-brand-muted/70">
                          {loc.coordsLabel}
                        </span>
                      </div>

                      <AnimatePresence initial={false}>
                        {isActive ? (
                          <m.p
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                            className="overflow-hidden pl-4.5 pt-2 text-xs sm:text-sm leading-relaxed text-brand-muted"
                          >
                            {loc.focus}
                          </m.p>
                        ) : null}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              <p className="pt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-brand-muted/75">
                {activeHub.region}
              </p>
            </div>

            {/* Right: Focused Map Showing Only the Hovered City/Country (6 cols) */}
            <div className="relative flex flex-col justify-between p-5 sm:p-7 lg:col-span-6">
              <div className="mb-2 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-line-dark/80 bg-brand-ink/75 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-text">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: activeHub.colorHex }}
                  />
                  <span>{activeHub.name}</span>
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-brand-muted">
                  {activeHub.coordsLabel}
                </span>
              </div>

              <div className="relative w-full aspect-[4/3] max-h-[20rem] overflow-hidden rounded-2xl border border-line-dark/70 bg-brand-ink/75">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,transparent_58%,rgba(23,20,38,0.85)_100%)]"
                />

                <AnimatePresence mode="wait">
                  <m.div
                    key={activeHub.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                    className="h-full w-full"
                  >
                    <ComposableMap
                      width={640}
                      height={480}
                      projection="geoMercator"
                      projectionConfig={{
                        center: activeHub.mapCenter,
                        scale: activeHub.mapScale,
                      }}
                      className="h-full w-full"
                    >
                      <Graticule
                        stroke="rgba(155, 139, 191, 0.08)"
                        strokeWidth={0.6}
                        step={[10, 10]}
                      />

                      <Geographies geography={geoUrl}>
                        {({
                          geographies,
                        }: {
                          geographies: Array<{
                            rsmKey: string;
                            id?: string;
                            properties?: { name?: string };
                          }>;
                        }) =>
                          geographies
                            .filter((geo) => geo.id !== "010")
                            .map((geo) => {
                              const isTargetCountry =
                                geo.id === activeHub.isoId ||
                                geo.properties?.name === activeHub.countryName;

                              return (
                                <Geography
                                  key={geo.rsmKey}
                                  geography={geo}
                                  fill={
                                    isTargetCountry ? "#2f2847" : "#1c182c"
                                  }
                                  stroke={
                                    isTargetCountry
                                      ? activeHub.colorHex
                                      : "#2e2844"
                                  }
                                  strokeWidth={isTargetCountry ? 1.4 : 0.5}
                                  strokeOpacity={isTargetCountry ? 0.9 : 0.55}
                                  style={{
                                    default: { outline: "none" },
                                    hover: { outline: "none" },
                                    pressed: { outline: "none" },
                                  }}
                                />
                              );
                            })
                        }
                      </Geographies>

                      <Marker coordinates={activeHub.coordinates}>
                        <circle
                          cx={0}
                          cy={0}
                          r={14}
                          fill={activeHub.colorHex}
                          fillOpacity={0.14}
                        />
                        <circle
                          cx={0}
                          cy={0}
                          r={6}
                          fill="#171426"
                          stroke={activeHub.colorHex}
                          strokeWidth={2}
                        />
                        <circle
                          cx={0}
                          cy={0}
                          r={2.5}
                          fill={activeHub.colorHex}
                        />

                        <g transform="translate(0, -18)">
                          <rect
                            x={-48}
                            y={-11}
                            width={96}
                            height={20}
                            rx={10}
                            fill="#171426"
                            fillOpacity={0.94}
                            stroke={activeHub.colorHex}
                            strokeWidth={1}
                          />
                          <text
                            textAnchor="middle"
                            y={2.5}
                            style={{
                              fontFamily:
                                "var(--font-jetbrains-mono), monospace",
                              fill: activeHub.colorHex,
                              fontSize: "10px",
                              fontWeight: 700,
                              letterSpacing: "0.08em",
                            }}
                          >
                            {activeHub.code} ·{" "}
                            {activeHub.name.split(",")[0].toUpperCase()}
                          </text>
                        </g>
                      </Marker>
                    </ComposableMap>
                  </m.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </MotionReveal>
    </Section>
  );
};

export default React.memo(WorldMapSection);
