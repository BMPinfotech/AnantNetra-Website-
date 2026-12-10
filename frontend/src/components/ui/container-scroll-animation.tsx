"use client";
import React, { useRef, useEffect, useState } from "react";
import { m, useScroll, useTransform } from "framer-motion";

interface ContainerScrollProps {
  titleComponent: string | React.ReactNode;
  children: React.ReactNode;
}

export const ContainerScroll: React.FC<ContainerScrollProps> = ({
  titleComponent,
  children,
}) => {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    const sync = () => {
      setIsDesktop(mediaQuery.matches && !reducedMotionQuery.matches);
    };

    sync();
    mediaQuery.addEventListener("change", sync);
    reducedMotionQuery.addEventListener("change", sync);
    return () => {
      mediaQuery.removeEventListener("change", sync);
      reducedMotionQuery.removeEventListener("change", sync);
    };
  }, []);

  if (!isDesktop) {
    return (
      <div className="brand-container relative py-8 sm:py-12 md:py-16">
        <div className="w-full">
          <Header titleComponent={titleComponent} />
          <CardFrame>{children}</CardFrame>
        </div>
      </div>
    );
  }

  return <DesktopScrollContainer titleComponent={titleComponent}>{children}</DesktopScrollContainer>;
};

const DesktopScrollContainer: React.FC<ContainerScrollProps> = ({
  titleComponent,
  children,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });

  const rotate = useTransform(scrollYProgress, [0, 1], [10, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);
  const translate = useTransform(scrollYProgress, [0, 1], [24, 0]);

  return (
    <div
      ref={containerRef}
      className="brand-container relative py-8 sm:py-12 md:py-16"
    >
      <div className="w-full" style={{ perspective: "1200px" }}>
        <Header titleComponent={titleComponent} />
        <m.div
          style={{
            rotateX: rotate,
            scale,
            translateY: translate,
          }}
        >
          <CardFrame>{children}</CardFrame>
        </m.div>
      </div>
    </div>
  );
};

interface HeaderProps {
  titleComponent: string | React.ReactNode;
}

export const Header: React.FC<HeaderProps> = ({ titleComponent }) => {
  return (
    <div className="mx-auto mb-8 md:mb-10 text-center">
      {titleComponent}
    </div>
  );
};

const CardFrame: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="relative mx-auto w-full max-w-5xl rounded-2xl md:rounded-3xl border border-line-dark bg-brand-surface/90 md:bg-brand-surface/80 p-2 sm:p-3 md:p-4 shadow-2xl md:backdrop-blur-sm">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-brand-accent/50 to-transparent" />
      <div className="flex items-center justify-between gap-3 border-b border-line-dark px-2 pb-2 mb-2 sm:px-3 sm:pb-3 sm:mb-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-brand-accent/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-brand-lavender/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-brand-muted/40" />
        </div>
        <span className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-muted">
          AnantNetra · Quantum Architecture
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-brand-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" />
          Live
        </span>
      </div>
      <div className="relative aspect-video w-full overflow-hidden rounded-xl md:rounded-2xl border border-line-dark bg-brand-ink">
        {children}
      </div>
    </div>
  );
};
