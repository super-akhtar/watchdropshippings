"use client";

import { useState } from "react";
import Link from "next/link";

const NAV_LINKS = {
  Shop: [
    { label: "New Arrivals", href: "#" },
    { label: "Best Sellers", href: "#" },
    { label: "Prestige Series", href: "#" },
    { label: "Sport Series", href: "#" },
    { label: "Classic Series", href: "#" },
  ],
  Company: [
    { label: "About Us", href: "#" },
    { label: "Craftsmanship", href: "#craftsmanship" },
    { label: "Sustainability", href: "#" },
    { label: "Press", href: "#" },
  ],
  Support: [
    { label: "FAQ", href: "#" },
    { label: "Shipping Policy", href: "#" },
    { label: "Returns & Warranty", href: "#" },
    { label: "Contact Us", href: "#" },
    { label: "Size Guide", href: "#" },
  ],
};

const ALREADY_SUBSCRIBED = ["test@test.com", "demo@tempus.com"];

function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "duplicate" | "error"
  >("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    await new Promise((r) => setTimeout(r, 1400));
    if (ALREADY_SUBSCRIBED.includes(email.toLowerCase().trim())) {
      setStatus("duplicate");
      return;
    }
    setStatus("success");
  }

  if (status === "success") {
    return (
      <div className="flex items-center gap-4 border border-white/20 px-6 py-4">
        <div className="w-6 h-6 rounded-full bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#fff"
            strokeWidth="2.5"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <div>
          <p className="text-[13px] font-medium text-white tracking-wide">
            You&apos;re subscribed.
          </p>
          <p className="text-[12px] text-white/45 mt-0.5 font-light">
            Welcome to Tempus. Expect exclusive offers in your inbox.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 w-full max-w-md">
      <form
        onSubmit={handleSubmit}
        className="flex"
        aria-label="Newsletter signup"
        noValidate
      >
        <label htmlFor="newsletter-email" className="sr-only">
          Your email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "duplicate" || status === "error") setStatus("idle");
          }}
          placeholder="Your email address"
          required
          disabled={status === "loading"}
          className="flex-1 bg-transparent border border-white/20 border-r-0 text-white font-sans text-[13px] px-5 py-3 placeholder:text-white/30 focus:outline-none focus:border-white/40 transition-colors duration-200 disabled:opacity-50 min-w-0"
        />
        <button
          type="submit"
          disabled={status === "loading" || !email.trim()}
          className="bg-white border border-white text-[#0D0D0B] font-sans text-[10px] font-medium tracking-[0.2em] uppercase px-6 py-3 whitespace-nowrap disabled:opacity-100 disabled:cursor-not-allowed hover:bg-transparent hover:text-white transition-all duration-300 flex items-center gap-2"
        >
          {status === "loading" ? (
            <>
              <svg
                className="animate-spin"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
              </svg>
              Sending
            </>
          ) : (
            "Subscribe"
          )}
        </button>
      </form>

      {status === "duplicate" && (
        <p className="text-[12px] text-amber-400/80 flex items-center gap-2 font-light">
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          This email is already subscribed.
        </p>
      )}
      {status === "error" && (
        <p className="text-[12px] text-red-400/80 flex items-center gap-2 font-light">
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="15" y1="9" x2="9" y2="15" />
            <line x1="9" y1="9" x2="15" y2="15" />
          </svg>
          Something went wrong. Please try again.
        </p>
      )}
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-white" aria-label="Site footer">
      {/* ── Newsletter strip ── */}
      <div className="bg-[#0D0D0B] px-4 md:px-8 py-14">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="shrink-0">
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-6 h-px bg-[#9A7428]" />
              <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-[#9A7428]">
                Stay Informed
              </span>
            </div>
            <h2 className="font-display text-[28px] md:text-[32px] font-light text-white leading-tight mb-2">
              The Tempus{" "}
              <em className="font-display italic text-[#9A7428]">Dispatch.</em>
            </h2>
            <p className="font-sans text-[13px] text-white/45 tracking-wide font-light">
              New arrivals, horological notes, and exclusive access.
            </p>
          </div>
          <NewsletterForm />
        </div>
      </div>

      {/* ── Main grid ── */}
      <div className="max-w-[1500px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-black/[0.07]">
          {/* Brand column */}
          <div className="py-14 lg:pr-12">
            <Link
              href="/"
              className="inline-flex items-baseline gap-2.5 mb-6"
              aria-label="Tempus Home"
            >
              <span className="font-display text-[22px] font-light tracking-[0.22em] uppercase text-[#0D0D0B]">
                Tempus
              </span>
              <span className="inline-block w-px h-3.5 bg-[#9A7428] self-center" />
              <span className="font-sans text-[8px] tracking-[0.28em] uppercase text-[#9A7428] font-normal leading-none self-center mt-0.5">
                Est. MMXXIV
              </span>
            </Link>
            <p className="font-sans text-[14px] font-light italic text-[#7A7670] leading-[1.7] mb-8 max-w-[240px]">
              Precision timepieces, carefully curated. Where every second is
              made to matter.
            </p>
            <div className="flex items-center gap-5">
              {[
                {
                  label: "Instagram",
                  href: "https://instagram.com",
                  icon: (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  ),
                },
                {
                  label: "X / Twitter",
                  href: "https://x.com",
                  icon: (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  ),
                },
                {
                  label: "Linkedin",
                  href: "https://nl.linkedin.com/in/lex-guis-7106a3186",
                  icon: (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  ),
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow Tempus on ${s.label}`}
                  className="text-[#7A7670] hover:text-[#0D0D0B] transition-colors duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(NAV_LINKS).map(([group, links]) => (
            <div key={group} className="py-14 lg:px-10">
              <h3 className="font-sans text-[10px] tracking-[0.26em] uppercase text-[#7A7670] font-medium mb-6 pb-3 border-b border-black/[0.07]">
                {group}
              </h3>
              <ul className="flex flex-col gap-3 list-none">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="font-sans text-[13px] font-light text-[#3A3830] hover:text-[#0D0D0B] transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-black/[0.07] px-4 md:px-8 py-6">
        <div className="max-w-[1500px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-[11px] text-[#7A7670] tracking-[0.02em] font-light">
            © {new Date().getFullYear()} Tempus Watches. All rights reserved.
          </p>
          <nav aria-label="Legal links">
            <ul className="flex items-center gap-6 list-none">
              {[
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Cookie Policy", href: "#" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="font-sans text-[11px] text-[#7A7670] hover:text-[#0D0D0B] transition-colors duration-200 tracking-[0.02em] font-light"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
