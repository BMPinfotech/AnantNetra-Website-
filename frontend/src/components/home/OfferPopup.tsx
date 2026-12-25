"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Gift, Sparkles, X } from "lucide-react";

const OFFER_TIERS = [
  {
    name: "Signal",
    oldPrice: "₹3,999/yr",
    newPrice: "₹3,599.10/yr",
  },
  {
    name: "Context",
    oldPrice: "₹9,999/yr",
    newPrice: "₹8,999.10/yr",
  },
  {
    name: "Command",
    oldPrice: "₹14,499/mo",
    newPrice: "₹13,049/mo",
  },
  {
    name: "Decision",
    oldPrice: "₹69,499/mo",
    newPrice: "₹62,549.10/mo",
  },
] as const;

export default function OfferPopup() {
  const router = useRouter();
  const [isMinimized, setIsMinimized] = useState(false);

  useEffect(() => {
    if (isMinimized) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMinimized(true);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMinimized]);

  const navigateToPricing = () => {
    setIsMinimized(true);
    router.push("/quantiqen#pricing");
  };

  if (isMinimized) {
    return (
      <aside
        aria-label="Christmas and New Year Offer"
        className="offer-bottom-left-shell"
      >
        <style>{`
          @keyframes offerPillSlideIn {
            0% {
              transform: translate3d(-16px, 12px, 0) scale(0.95);
            }
            100% {
              transform: translate3d(0, 0, 0) scale(1);
            }
          }
          @keyframes offerPillJitter {
            0%, 80%, 100% {
              transform: translate3d(0, 0, 0) rotate(0deg);
            }
            83% {
              transform: translate3d(-3px, -1px, 0) rotate(-1.5deg);
            }
            86% {
              transform: translate3d(3px, 1px, 0) rotate(1.5deg);
            }
            89% {
              transform: translate3d(-2px, 1px, 0) rotate(-1.1deg);
            }
            92% {
              transform: translate3d(2px, -1px, 0) rotate(1.1deg);
            }
            95% {
              transform: translate3d(-1px, 0, 0) rotate(-0.6deg);
            }
          }
          @keyframes offerPing {
            75%, 100% {
              transform: scale(2);
              opacity: 0;
            }
          }
          .offer-bottom-left-shell {
            position: fixed;
            left: 14px;
            bottom: 30px;
            max-width: calc(100vw - 104px);
            z-index: 45;
            pointer-events: none;
          }
          @media (min-width: 640px) {
            .offer-bottom-left-shell {
              left: 20px;
              bottom: 20px;
              max-width: none;
            }
          }
          .offer-aside-pill {
            pointer-events: auto;
            display: flex;
            align-items: center;
            gap: 8px;
            max-width: 100%;
            cursor: pointer;
            border-radius: 9999px;
            border: 1px solid #f47b35;
            background: rgba(24, 20, 39, 0.96);
            padding: 8px 12px;
            text-align: left;
            color: #ffffff;
            box-shadow: 0 14px 36px rgba(0, 0, 0, 0.55), 0 0 24px rgba(244, 123, 53, 0.28);
            backdrop-filter: blur(18px);
            -webkit-backdrop-filter: blur(18px);
            animation: offerPillSlideIn 0.35s cubic-bezier(0.22, 1, 0.36, 1) both, offerPillJitter 3.2s ease-in-out 0.6s infinite;
            transition: transform 0.2s ease, background-color 0.2s ease;
          }
          @media (min-width: 640px) {
            .offer-aside-pill {
              gap: 10px;
              padding: 10px 16px;
            }
          }
          .offer-pill-label {
            min-width: 0;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            font-size: 11px;
            font-weight: 700;
            letter-spacing: 0.02em;
            color: #ffffff;
          }
          @media (min-width: 640px) {
            .offer-pill-label {
              font-size: 12px;
            }
          }
          .offer-aside-pill:hover {
            animation-play-state: paused;
            transform: translateY(-2px);
            background: #231d38;
          }
          .offer-ping-dot {
            position: absolute;
            inset: 0;
            border-radius: 9999px;
            background: #f47b35;
            opacity: 0.75;
            animation: offerPing 1.6s cubic-bezier(0, 0, 0.2, 1) infinite;
          }
          @media (prefers-reduced-motion: reduce) {
            .offer-aside-pill,
            .offer-ping-dot {
              animation: none;
            }
          }
        `}</style>

        <button
          type="button"
          onClick={() => setIsMinimized(false)}
          aria-label="Show Christmas and New Year Offer popup"
          className="offer-aside-pill"
        >
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="offer-ping-dot" />
            <span
              className="relative inline-flex h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: "#f47b35" }}
            />
          </span>
          <Gift
            className="h-4 w-4 shrink-0"
            style={{ color: "#ff9e64" }}
            aria-hidden="true"
          />
          <span className="offer-pill-label">
            Christmas &amp; New Year Offer
          </span>
          <span
            className="shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] font-extrabold"
            style={{ backgroundColor: "#f47b35", color: "#171426" }}
          >
            10% OFF
          </span>
        </button>
      </aside>
    );
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="offer-popup-title"
      data-lenis-prevent
      onClick={() => setIsMinimized(true)}
      className="offer-modal-backdrop"
    >
      <style>{`
        @keyframes offerCenterPopIn {
          0% {
            transform: translate3d(0, 18px, 0) scale(0.95);
          }
          100% {
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
        @keyframes offerCtaShimmer {
          0% {
            transform: translateX(-140%) skewX(-12deg);
          }
          55%, 100% {
            transform: translateX(260%) skewX(-12deg);
          }
        }
        .offer-modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 95;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
          background: rgba(10, 8, 20, 0.74);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
        }
        .offer-center-card {
          position: relative;
          width: 100%;
          max-width: 460px;
          max-height: 90dvh;
          overflow-y: auto;
          cursor: pointer;
          border-radius: 20px;
          border: 1px solid rgba(244, 123, 53, 0.78);
          background: rgba(24, 20, 39, 0.98);
          padding: 20px;
          color: #ffffff;
          box-shadow: 0 28px 80px rgba(0, 0, 0, 0.78), 0 0 44px rgba(244, 123, 53, 0.28);
          animation: offerCenterPopIn 0.38s cubic-bezier(0.22, 1, 0.36, 1) both;
          transition: border-color 0.2s ease;
        }
        .offer-center-card:hover {
          border-color: #f47b35;
        }
        @media (min-width: 640px) {
          .offer-center-card {
            padding: 26px;
          }
        }
        .offer-top-line {
          position: absolute;
          left: 0;
          right: 0;
          top: 0;
          height: 4px;
          background: linear-gradient(90deg, #f47b35, #ffab73, #9b8bbf);
        }
        .offer-corner-glow {
          pointer-events: none;
          position: absolute;
          top: -64px;
          left: -64px;
          width: 180px;
          height: 180px;
          border-radius: 9999px;
          background: rgba(244, 123, 53, 0.2);
          filter: blur(48px);
        }
        .offer-close-btn {
          position: absolute;
          right: 14px;
          top: 14px;
          z-index: 20;
          display: flex;
          width: 32px;
          height: 32px;
          cursor: pointer;
          align-items: center;
          justify-content: center;
          border-radius: 9999px;
          border: 1px solid rgba(255, 255, 255, 0.22);
          background: #25203b;
          color: #e6e0f3;
          transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
        }
        .offer-close-btn:hover {
          border-color: #f47b35;
          background: #f47b35;
          color: #171426;
        }
        .offer-tier-grid {
          position: relative;
          z-index: 10;
          margin-top: 16px;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
        }
        .offer-tier-card {
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          background: #231e36;
          padding: 10px 12px;
          transition: border-color 0.2s ease;
        }
        .offer-tier-card:hover {
          border-color: rgba(244, 123, 53, 0.8);
        }
        .offer-old-price {
          font-size: 12px;
          font-weight: 500;
          color: #c4bdd4;
          text-decoration: line-through;
          text-decoration-color: #f47b35;
          text-decoration-thickness: 2px;
        }
        .offer-new-price {
          font-size: 14px;
          font-weight: 800;
          color: #ffffff;
        }
        @media (min-width: 640px) {
          .offer-new-price {
            font-size: 15px;
          }
        }
        .offer-cta-btn {
          position: relative;
          display: flex;
          width: 100%;
          align-items: center;
          justify-content: center;
          gap: 8px;
          overflow: hidden;
          border-radius: 12px;
          background: #f47b35;
          padding: 12px 18px;
          font-size: 14px;
          font-weight: 800;
          color: #171426;
          text-decoration: none;
          box-shadow: 0 10px 28px rgba(244, 123, 53, 0.38);
          transition: background-color 0.2s ease;
        }
        .offer-cta-btn:hover {
          background: #ff8c47;
        }
        .offer-cta-shimmer {
          position: absolute;
          top: 0;
          bottom: 0;
          left: 0;
          width: 34%;
          pointer-events: none;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.35), transparent);
          animation: offerCtaShimmer 3.2s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .offer-center-card,
          .offer-cta-shimmer {
            animation: none;
          }
        }
      `}</style>

      <div
        onClick={(event) => {
          event.stopPropagation();
          navigateToPricing();
        }}
        className="offer-center-card"
      >
        <div aria-hidden="true" className="offer-top-line" />
        <div aria-hidden="true" className="offer-corner-glow" />

        {/* Cross / Minimize to Bottom-Left Button */}
        <button
          type="button"
          aria-label="Close offer popup and show at bottom left"
          onClick={(event) => {
            event.stopPropagation();
            setIsMinimized(true);
          }}
          className="offer-close-btn"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* Badges */}
        <div
          className="relative z-10 flex flex-wrap items-center gap-2"
          style={{ paddingRight: "40px" }}
        >
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.12em]"
            style={{ backgroundColor: "#f47b35", color: "#171426" }}
          >
            <Gift className="h-3.5 w-3.5" aria-hidden="true" />
            Christmas &amp; New Year Offer
          </span>
          <span
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em]"
            style={{
              border: "1px solid rgba(155, 139, 191, 0.5)",
              backgroundColor: "#25203b",
              color: "#ede8f7",
            }}
          >
            <Sparkles
              className="h-3 w-3"
              style={{ color: "#ff9e64" }}
              aria-hidden="true"
            />
            QEN NEW YEAR DROP
          </span>
        </div>

        {/* Title & Subtitle */}
        <div className="relative z-10 mt-4">
          <h2
            id="offer-popup-title"
            className="font-heading text-xl sm:text-2xl font-extrabold leading-snug text-white"
          >
            Flat <span style={{ color: "#ff9e64" }}>10% OFF</span> on QUANTIQEN
            Plans
          </h2>
          <p
            className="mt-1.5 text-xs sm:text-sm leading-relaxed"
            style={{ color: "#d4cde3" }}
          >
            Special holiday pricing across Signal, Context, Command &amp;
            Decision tiers. Click anywhere on the offer to view full pricing.
          </p>
        </div>

        {/* Compact 2x2 Tier Grid */}
        <div className="offer-tier-grid">
          {OFFER_TIERS.map((tier) => (
            <div key={tier.name} className="offer-tier-card">
              <div className="flex items-center justify-between gap-1">
                <span className="text-xs sm:text-sm font-bold text-white">
                  {tier.name}
                </span>
                <span
                  className="font-mono text-[10px] font-bold"
                  style={{ color: "#ff9e64" }}
                >
                  -10%
                </span>
              </div>
              <div className="mt-1.5 flex flex-col">
                <span className="offer-old-price">{tier.oldPrice}</span>
                <span className="offer-new-price">{tier.newPrice}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Primary CTA */}
        <div className="relative z-10 mt-5">
          <Link
            href="/quantiqen#pricing"
            onClick={(event) => {
              event.stopPropagation();
              setIsMinimized(true);
            }}
            className="group offer-cta-btn"
          >
            <span aria-hidden="true" className="offer-cta-shimmer" />
            <span className="relative z-10">View New Year Pricing</span>
            <ArrowRight
              className="relative z-10 h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
