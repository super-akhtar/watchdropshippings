"use client";

import Image from "next/image";
import { useGsapReveal } from "@/hooks/useGsapReveal";

const VALUES = [
  {
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: "Precision Engineering",
    description:
      "Every timepiece is selected for mechanical integrity. We partner with manufacturers who uphold Swiss and Japanese horological excellence.",
  },
  {
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
    title: "Curated Selection",
    description:
      "Each watch passes rigorous evaluation — materials, finishing, movement accuracy, and enduring design are all carefully assessed.",
  },
  {
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: "Backed by Confidence",
    description:
      "2-year warranty, 30-day returns, and dedicated support. When you invest in Tempus, the relationship doesn't end at checkout.",
  },
];

export default function BrandValues() {
  const headingRef = useGsapReveal({ preset: "fadeUp" });
  const imageRef = useGsapReveal({ preset: "slideLeft", delay: 0.1 });
  const valuesRef = useGsapReveal({
    preset: "stagger",
    staggerSelector: "[data-stagger]",
    staggerAmount: 0.15,
    delay: 0.2,
  });

  return (
    <section
      id="craftsmanship"
      className="bg-white md:py-20 py-10 overflow-hidden"
      aria-labelledby="values-heading"
    >
      <div className="max-w-[1500px] mx-auto px-4 md:px-8">
        {/* ── Section header ── */}
        <div ref={headingRef} className="text-center mb-16 opacity-0">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="block w-6 h-px bg-[#9A7428]" />
            <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-[#9A7428]">
              Our Philosophy
            </span>
            <span className="block w-6 h-px bg-[#9A7428]" />
          </div>

          <h2
            id="values-heading"
            className="font-display font-light leading-[1.05] tracking-[-0.01em] text-[#0D0D0B] max-w-3xl mx-auto"
            style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
          >
            Driven by <span className="italic text-[#9A7428] heading">Craft,</span>
            <br className="hidden sm:block" /> Built to Last.
          </h2>

          <p className="font-sans text-[14px] md:text-[16px] font-light text-[#7A7670] leading-[1.7] mt-6 max-w-[590px] mx-auto">
            We believe a watch is more than an instrument — it's a declaration of
            who you are. That's why every piece in our collection is chosen with
            intention.
          </p>
        </div>

        {/* ── Main content ── */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* ── Image ── */}
          <div ref={imageRef} className="relative opacity-0">
            <div className="relative w-full aspect-[4/4] overflow-hidden bg-[#F5F3EE]">
              <Image
                src="https://images.unsplash.com/photo-1619134778706-7015533a6150?w=900&q=80"
                alt="Watchmaker inspecting a precision movement — Tempus craftsmanship commitment"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-[#0D0D0B]/15" />
            </div>
          </div>

          {/* ── Values ── */}
          <div ref={valuesRef} className="flex flex-col gap-10">
            {VALUES.map((v, idx) => (
              <div
                key={v.title}
                data-stagger
                className="flex gap-6 group opacity-0"
              >
                <div className="shrink-0 text-[#9A7428] group-hover:scale-110 transition-transform duration-300">
                  {v.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-[20px] font-light text-[#0D0D0B] mb-3 tracking-[-0.01em]">
                    {v.title}
                  </h3>
                  <p className="font-sans text-[13px] text-[#7A7670] font-light leading-[1.7]">
                    {v.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Trust bar ── */}
        <div className="border-t border-black/[0.08] pt-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
            {[
              {
                icon: (
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                ),
                label: "2-Year Warranty",
              },
              {
                icon: (
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  >
                    <polyline points="1 4 1 10 7 10" />
                    <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
                  </svg>
                ),
                label: "30-Day Returns",
              },
              {
                icon: (
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                ),
                label: "Free Global Shipping",
              },
              {
                icon: (
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  >
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                  </svg>
                ),
                label: "Swiss Movements",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center text-center gap-4 py-4"
              >
                <span className="text-[#9A7428]">{item.icon}</span>
                <p className="font-sans text-[10px] text-[#7A7670] tracking-[0.22em] uppercase font-medium">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}