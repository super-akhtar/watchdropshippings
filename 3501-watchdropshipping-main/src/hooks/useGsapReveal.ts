"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type RevealOptions = {
  /** Animation variant */
  preset?: "fadeUp" | "fadeIn" | "slideLeft" | "slideRight" | "stagger";
  /** Stagger child selector — only used when preset = "stagger" */
  staggerSelector?: string;
  staggerAmount?: number;
  delay?: number;
  duration?: number;
  scrub?: boolean;
};

/**
 * Attach to a container ref. On scroll-into-view the element (or its
 * staggered children) animate in. Cleans up on unmount.
 */
export function useGsapReveal<T extends HTMLElement = HTMLDivElement>(
  options: RevealOptions = {}
) {
  const ref = useRef<T>(null);

  const {
    preset = "fadeUp",
    staggerSelector = "[data-stagger]",
    staggerAmount = 0.12,
    delay = 0,
    duration = 0.9,
    scrub = false,
  } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let ctx = gsap.context(() => {
      const triggerDefaults = {
        trigger: el,
        start: "top 88%",
        toggleActions: scrub ? undefined : "play none none none",
        scrub: scrub ? 1 : false,
      };

      if (preset === "stagger") {
        const children = el.querySelectorAll(staggerSelector);
        gsap.fromTo(
          children,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration,
            delay,
            stagger: staggerAmount,
            ease: "power3.out",
            scrollTrigger: triggerDefaults,
          }
        );
        return;
      }

      const from: gsap.TweenVars =
        preset === "fadeIn"
          ? { opacity: 0 }
          : preset === "slideLeft"
          ? { opacity: 0, x: -60 }
          : preset === "slideRight"
          ? { opacity: 0, x: 60 }
          : { opacity: 0, y: 48 }; // fadeUp default

      gsap.fromTo(el, from, {
        opacity: 1,
        x: 0,
        y: 0,
        duration,
        delay,
        ease: "power3.out",
        scrollTrigger: triggerDefaults,
      });
    }, el);

    return () => ctx.revert();
  }, [preset, staggerSelector, staggerAmount, delay, duration, scrub]);

  return ref;
}