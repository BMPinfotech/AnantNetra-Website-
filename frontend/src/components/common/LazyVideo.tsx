"use client";

import { useEffect, useRef, useState } from "react";

type LazyVideoProps = {
  src: string;
  mobileSrc?: string;
  className?: string;
};

export default function LazyVideo({ src, mobileSrc, className }: LazyVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoSrc, setVideoSrc] = useState<string | undefined>(undefined);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting) {
          const isDesktop = window.matchMedia("(min-width: 768px)").matches;
          setVideoSrc(isDesktop || !mobileSrc ? src : mobileSrc);
        }
      },
      { rootMargin: "40px 0px", threshold: 0.05 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [src, mobileSrc]);

  useEffect(() => {
    const el = videoRef.current;
    if (!videoSrc || !el) return;

    if (isVisible) {
      void el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [videoSrc, isVisible]);

  return (
    <video
      ref={videoRef}
      src={videoSrc}
      autoPlay={Boolean(videoSrc)}
      loop
      muted
      playsInline
      preload={videoSrc ? "metadata" : "none"}
      onLoadedData={(e) => {
        if (isVisible) {
          void e.currentTarget.play().catch(() => {});
        }
      }}
      className={className}
      draggable={false}
    />
  );
}
