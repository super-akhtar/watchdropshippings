"use client";

import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-white flex flex-col">
      {/* ── Top bar ── */}
      <div className="border-b border-black/[0.08] bg-white">
        <div className="max-w-[1500px] mx-auto px-4 md:px-8 py-5">
          <Link
            href="/"
            className="flex items-baseline gap-2.5 w-fit"
            aria-label="Tempus Watches Home"
          >
            <span className="font-display text-[22px] font-light tracking-[0.22em] uppercase leading-none text-[#0D0D0B]">
              Tempus
            </span>
            <span className="inline-block w-px h-3.5 bg-[#9A7428] self-center" />
            <span className="font-sans text-[8.5px] tracking-[0.28em] uppercase text-[#9A7428] font-normal leading-none self-center mt-0.5">
              Est. MMXXIV
            </span>
          </Link>
        </div>
      </div>

      {/* ── Main content ── */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 md:px-8 py-24 text-center relative overflow-hidden">
        {/* Subtle background grid */}
        <div
          className="absolute inset-0 opacity-[0.015] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(#0D0D0B 1px, transparent 1px), linear-gradient(90deg, #0D0D0B 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
          aria-hidden="true"
        />

        {/* 404 number */}
        <div className="relative z-10 mb-8">
          <p
            className="font-display text-[clamp(8rem,25vw,18rem)] leading-none text-[#0D0D0B]/[0.04] select-none"
            aria-hidden="true"
          >
            404
          </p>
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Watch icon */}
            <div className="w-24 h-24 border border-black/[0.08] rounded-full flex items-center justify-center bg-white">
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#9A7428"
                strokeWidth="1.2"
                opacity="0.6"
              >
                <circle cx="12" cy="12" r="7" />
                <polyline points="12 9 12 12 13.5 13.5" />
                <path d="M16.51 17.35l-.35 3.83a2 2 0 01-2 1.82H9.83a2 2 0 01-2-1.82l-.35-3.83m.01-10.7l.35-3.83A2 2 0 019.83 1h4.35a2 2 0 012 1.82l.35 3.83" />
              </svg>
            </div>
          </div>
        </div>

        {/* Copy */}
        <div className="relative z-10 max-w-lg">
          {/* Eyebrow */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="block w-6 h-px bg-[#9A7428]" />
            <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-[#9A7428]">
              Page Not Found
            </span>
            <span className="block w-6 h-px bg-[#9A7428]" />
          </div>

          <h1 className="font-display font-light leading-[1.05] tracking-[-0.01em] text-[#0D0D0B] mb-6" style={{ fontSize: "clamp(2.5rem, 5vw, 3.5rem)" }}>
            Lost in <span className="italic text-[#9A7428]">Time</span>
          </h1>

          <p className="font-sans text-[15px] font-light text-[#7A7670] leading-[1.7] mb-12 max-w-md mx-auto">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
            Let&apos;s get you back to something worth your time.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="font-sans text-[10px] font-medium tracking-[0.2em] uppercase px-8 py-4 bg-[#0D0D0B] text-white hover:bg-[#2A2620] transition-colors duration-300 text-center"
            >
              Back to Home
            </Link>
            <Link
              href="/#collection"
              className="font-sans text-[10px] font-medium tracking-[0.2em] uppercase px-8 py-4 border border-black/[0.12] text-[#0D0D0B] hover:bg-[#0D0D0B] hover:border-[#0D0D0B] hover:text-white transition-all duration-300 text-center"
            >
              Browse Collection
            </Link>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-black/[0.08] bg-white">
        <div className="max-w-[1500px] mx-auto px-4 md:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-[11px] text-[#7A7670] tracking-[0.02em] font-light">
            © {new Date().getFullYear()} Tempus Watches. All rights reserved.
          </p>
          <div className="flex gap-6">
            {[
              { label: "Privacy Policy", href: "#" },
              { label: "Terms of Service", href: "#" },
              { label: "Contact Us", href: "#" },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="font-sans text-[11px] text-[#7A7670] hover:text-[#0D0D0B] transition-colors duration-200 tracking-[0.02em] font-light"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}