"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-hero]",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.11,
          ease: "power3.out",
          delay: 0.3,
        }
      );

      gsap.to("[data-hero-img]", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen bg-white overflow-hidden"
      aria-label="Hero — Tempus Watch Store"
    >
      {/* ── Right panel: full-bleed image ── */}
      <div className="absolute inset-y-0 right-0 w-1/2 hidden lg:block" aria-hidden="true">
        {/* image fills panel completely */}
        <div data-hero-img className="absolute inset-0 scale-110 origin-center">
          <img
            src="/hero.webp"
            alt=""
            className="w-full h-full object-cover object-center"
          />
          {/* dark overlay so text sitting on it stays readable */}
          <div className="absolute inset-0 bg-[#0D0D0B]/50" />
        </div>

        {/* Thin vertical separator */}
        <div className="absolute inset-y-0 left-0 w-px bg-[#9A7428]/25" />

        {/* Price — anchored bottom-right inside panel */}
        <div
          data-hero
          className="opacity-0 absolute bottom-14 right-12 text-right z-10"
        >
          <p className="font-sans text-[9px] tracking-[0.26em] uppercase text-white/40 mb-2">
            Starting from new
          </p>
          <p className="font-display text-[4rem] font-light leading-none text-white">
            $189
          </p>
          <span className="block w-8 h-px bg-[#9A7428] ml-auto mt-3" />
        </div>

        {/* Swiss movement label — top of panel */}
        {/* <div
          data-hero
          className="opacity-0 absolute top-14 left-10 z-10 flex items-center gap-3"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#9A7428]" />
          <span className="font-sans text-[10px] tracking-[0.22em] uppercase text-white/55">
            Swiss Movement
          </span>
        </div> */}
      </div>

      {/* ── Left panel: copy ── */}
      <div className="relative z-10 min-h-screen flex items-center 2xl:max-w-[1630px] 2xl:mx-auto w-full">
        <div className="w-full lg:w-1/2 px-4 md:px-8 lg:px-8 2xl:px-24 py-24 lg:py-0">

          {/* Eyebrow */}
          <div data-hero className="opacity-0 flex items-center gap-3 mb-10">
            <span className="block w-6 h-px bg-[#9A7428]" />
            <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-[#9A7428]">
              Precision Since 2024
            </span>
          </div>

          {/* Headline */}
          <h1 data-hero className="opacity-0 mb-8">
            <span
              className="block font-display font-light leading-[1.03] tracking-[-0.01em] text-[#0D0D0B] heading"
              style={{ fontSize: "clamp(2.8rem, 5.5vw, 5rem)" }}
            >
              Time, Worn
            </span>
            <span
              className="block font-display font-light leading-[1.03] tracking-[-0.01em] italic text-[#9A7428] heading"
              style={{ fontSize: "clamp(2.8rem, 5.5vw, 5rem)" }}
            >
              With Intent.
            </span>
          </h1>

          <p data-hero className="opacity-0 font-sans text-[15px] xl:text-[18px] font-light text-[#7A7670] leading-[1.8] xl:leading-[1.6] mb-10 max-w-[380px]">
            Curated timepieces for those who understand that a watch is not
            merely an instrument — it is a declaration of who you are.
          </p>

          {/* CTAs */}
          <div data-hero className="opacity-0 flex flex-col sm:flex-row gap-3 mb-16">
            <Link
              href="/#collection"
              className="font-sans text-[10px] font-medium tracking-[0.16em] uppercase px-8 py-4 bg-[#0D0D0B] text-white hover:bg-[#2A2620] transition-colors duration-200 text-center"
            >
              Explore Collection
            </Link>
            <Link
              href="#"
              className="font-sans text-[10px] font-medium tracking-[0.16em] uppercase px-8 py-4 border border-black/15 text-[#0D0D0B] hover:border-black/40 transition-colors duration-200 text-center"
            >
              Our Story
            </Link>
          </div>

          {/* Stats */}
          <div data-hero className="opacity-0 pt-8 border-t border-black/[0.07] grid grid-cols-3 gap-8 max-w-[380px]">
            {[
              { value: "500+", label: "Timepieces" },
              { value: "12K+", label: "Customers" },
              { value: "4.9★", label: "Avg Rating" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-[2.2rem] font-light text-[#0D0D0B] leading-none mb-2">
                  {stat.value}
                </p>
                <p className="font-sans text-[9px] tracking-[0.22em] uppercase text-[#7A7670]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Mobile: image strip below copy ── */}
      <div className="lg:hidden relative w-full h-[60vw] overflow-hidden">
        <img
          src="/hero.webp"
          alt="Premium luxury watch — Tempus"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#0D0D0B]/40" />
        <div className="absolute bottom-6 right-6 text-right">
          <p className="font-sans text-[9px] tracking-[0.22em] uppercase text-white/40 mb-1">Starting from</p>
          <p className="font-display text-4xl font-light text-white leading-none">$189</p>
        </div>
      </div>

      {/* ── Scroll cue ── */}
      <div
        className="absolute bottom-10 left-8 hidden lg:flex flex-col items-center gap-2 pointer-events-none"
        aria-hidden="true"
      >
        <div className="w-px h-12 bg-gradient-to-b from-black/20 to-transparent" />
        <span
          className="font-sans text-[9px] tracking-[0.3em] uppercase text-[#7A7670]"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          Scroll
        </span>
      </div>
    </section>
  );
}