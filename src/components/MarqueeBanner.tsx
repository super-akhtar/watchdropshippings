"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const ROW_ONE = [
  "Free Worldwide Shipping",
  "Swiss Automatic Movement",
  "2-Year Warranty",
  "Sapphire Crystal Glass",
  "30-Day Returns",
  "Exhibition Caseback",
  "Authenticity Guaranteed",
  "Premium Packaging",
];

const ROW_TWO = [
  "Precision Engineered",
  "Water Resistant to 100M",
  "In-House Servicing",
  "Stainless Steel Case",
  "Luminous Hands",
  "Scratch Resistant",
  "ISO Certified",
  "Lifetime Support",
];

function MarqueeRow({
  items,
  direction = "left",
  speed = 40,
  variant = "gold",
}: {
  items: string[];
  direction?: "left" | "right";
  speed?: number;
  variant?: "gold" | "light";
}) {
  const all = [...items, ...items, ...items];

  const textColor = variant === "gold" ? "text-[#9A7428]" : "text-white/70";

  return (
    <div className="overflow-hidden relative">
      <div
        className="flex whitespace-nowrap"
        style={{
          animation: `marquee-${direction} ${speed}s linear infinite`,
          width: "max-content",
        }}
      >
        {all.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-6 px-3">
            <span
              className={`font-sans text-[11px] font-medium tracking-[0.22em] uppercase ${textColor}`}
            >
              {item}
            </span>
            <span className="text-white/20 text-[8px]">●</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function MarqueeBanner() {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        wrapperRef.current,
        { opacity: 0, y: -8 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power2.out", delay: 0.1 }
      );
    }, wrapperRef);
    return () => ctx.revert();
  }, []);

  return (
    <>
      <div
        ref={wrapperRef}
        className="relative overflow-hidden bg-[#0D0D0B] opacity-0"
        aria-label="Store benefits"
      >
        {/* Top accent line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#9A7428]/40 to-transparent" />

        {/* Row 1 — scrolls left, gold text */}
        <div className="py-4">
          <MarqueeRow items={ROW_ONE} direction="left" speed={38} variant="gold" />
        </div>

        {/* Thin divider between rows */}
        <div className="mx-8 h-px bg-white/[0.06]" />

        {/* Row 2 — scrolls right, light text */}
        <div className="py-4">
          <MarqueeRow items={ROW_TWO} direction="right" speed={44} variant="light" />
        </div>

        {/* Bottom accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#9A7428]/40 to-transparent" />
      </div>

      <style>{`
        @keyframes marquee-left {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
        @keyframes marquee-right {
          0%   { transform: translateX(-33.333%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </>
  );
}