"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import CartIcon from "./CartIcon";
import gsap from "gsap";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const { data: session } = useSession();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { y: -64, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", delay: 0.3 }
      );
    }, headerRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const NAV_LINKS = [
    { label: "Home", href: "/#" },
    { label: "Collection", href: "/#collection" },
    { label: "Craftsmanship", href: "/#craftsmanship" },
  ];

  // Hero is white-left / dark-right — navbar always sits over both halves.
  // Initial state: dark text (readable over white left), ghost CTA (readable over dark right).
  // Scrolled: solid white bar, solid ink CTA.
  const scrolledOrOpen = scrolled || menuOpen;

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 opacity-0 transition-all duration-500 ${
        scrolledOrOpen
          ? "bg-white border-b border-black/[0.08]"
          : "bg-white/[0.97] border-b border-black/[0.06]"
      }`}
    >
      <nav
        className="max-w-[1500px] mx-auto md:px-8 px-4 h-16 flex items-center justify-between md:gap-10"
        aria-label="Main navigation"
      >
        {/* ── Logo ── */}
        <Link
          href="/"
          className="flex items-baseline gap-2.5 shrink-0"
          aria-label="Tempus Watches Home"
        >
          <span className="font-display md:text-[22px] font-light tracking-[0.22em] uppercase leading-none text-[#0D0D0B]">
            Tempus
          </span>
          <span className="inline-block w-px h-3.5 bg-[#9A7428] self-center" />
          <span className="font-sans text-[8.5px] tracking-[0.28em] uppercase text-[#9A7428] font-normal leading-none self-center mt-0.5">
            Est. MMXXIV
          </span>
        </Link>

        {/* ── Desktop nav links ── */}
        <ul className="hidden lg:flex items-center gap-9 list-none flex-1 justify-center">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="font-sans text-[11px] tracking-[0.14em] uppercase font-normal text-[#3A3830] hover:text-[#0D0D0B] transition-colors duration-200 pb-0.5 border-b border-transparent hover:border-[#9A7428]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* ── Desktop right ── */}
        <div className="hidden lg:flex items-center gap-5 shrink-0">

          {/* Cart */}
          <span className="text-[#3A3830]">
            <CartIcon />
          </span>

          {/* User */}
          {session ? (
            <div className="relative group">
              <button
                aria-label="User menu"
                className="text-[#3A3830] hover:text-[#0D0D0B] transition-colors duration-200"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </button>
              <div className="absolute right-0 top-full mt-3 w-52 bg-white border border-black/[0.08] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-1 group-hover:translate-y-0">
                <div className="px-4 py-3 border-b border-black/[0.06]">
                  <p className="text-[12px] font-medium text-[#0D0D0B] truncate">{session.user?.name ?? "User"}</p>
                  <p className="text-[11px] text-[#7A7670] truncate">{session.user?.email}</p>
                </div>
                <div className="py-1.5">
                  <Link
                    href="/orders"
                    className="block px-4 py-2 text-[11px] tracking-[0.1em] uppercase text-[#3A3830] hover:text-[#0D0D0B] hover:bg-black/[0.03] transition-colors duration-150"
                  >
                    My Orders
                  </Link>
                  <button
                    onClick={() => signOut({ callbackUrl: "/" })}
                    className="w-full text-left px-4 py-2 text-[11px] tracking-[0.1em] uppercase text-red-500 hover:bg-black/[0.03] transition-colors duration-150"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <Link
              href="/login"
              className="font-sans text-[11px] tracking-[0.14em] uppercase text-[#3A3830] hover:text-[#0D0D0B] transition-colors duration-200"
            >
              Sign In
            </Link>
          )}

          {/* CTA — ghost border always, fills on scroll */}
          <Link
            href="/#collection"
            className={`font-sans text-[10px] font-medium tracking-[0.16em] uppercase px-[18px] py-[9px] border transition-all duration-200 ${
              scrolledOrOpen
                ? "bg-[#0D0D0B] border-[#0D0D0B] text-white hover:bg-[#2A2620]"
                : "bg-transparent border-[#0D0D0B]/30 text-[#0D0D0B] hover:border-[#0D0D0B] hover:bg-[#0D0D0B] hover:text-white"
            }`}
          >
            Shop Now
          </Link>
        </div>

        {/* ── Mobile right ── */}
        <div className="lg:hidden flex items-center gap-4">
          <span className="text-[#3A3830]">
            <CartIcon />
          </span>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle mobile menu"
            aria-expanded={menuOpen}
            className="p-2 text-[#0D0D0B] transition-colors duration-200"
          >
            {menuOpen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <line x1="3" y1="7" x2="21" y2="7" />
                <line x1="3" y1="12" x2="15" y2="12" />
                <line x1="3" y1="17" x2="21" y2="17" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* ── Mobile menu ── */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-black/[0.06] shadow-2xl">
          <div className="px-4 py-6 flex flex-col gap-1 border-b border-black/[0.06]">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-sans text-[11px] tracking-[0.14em] uppercase text-[#3A3830] hover:text-[#0D0D0B] transition-colors duration-200 py-2.5 border-b border-black/[0.05] last:border-0"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="px-4 py-6 border-b border-black/[0.06]">
            {session ? (
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-full bg-[#0D0D0B] flex items-center justify-center text-white text-[11px] font-medium shrink-0">
                    {session.user?.name
                      ? session.user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
                      : session.user?.email?.[0].toUpperCase() ?? "U"}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#0D0D0B] truncate">{session.user?.name ?? "User"}</p>
                    <p className="text-[11px] text-[#7A7670] truncate">{session.user?.email}</p>
                  </div>
                </div>
                <Link
                  href="/orders"
                  className="font-sans text-[11px] tracking-[0.14em] uppercase text-[#3A3830] hover:text-[#0D0D0B] transition-colors duration-200 py-2"
                  onClick={() => setMenuOpen(false)}
                >
                  My Orders
                </Link>
                <button
                  onClick={() => { setMenuOpen(false); signOut({ callbackUrl: "/" }); }}
                  className="text-left font-sans text-[11px] tracking-[0.14em] uppercase text-red-500 hover:text-red-600 transition-colors duration-200 py-2"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-1">
                <Link
                  href="/login"
                  className="font-sans text-[11px] tracking-[0.14em] uppercase text-[#3A3830] hover:text-[#0D0D0B] transition-colors duration-200 py-2"
                  onClick={() => setMenuOpen(false)}
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="font-sans text-[11px] tracking-[0.14em] uppercase text-[#3A3830] hover:text-[#0D0D0B] transition-colors duration-200 py-2"
                  onClick={() => setMenuOpen(false)}
                >
                  Create Account
                </Link>
              </div>
            )}
          </div>

          <div className="px-8 py-6">
            <Link
              href="/#collection"
              className="block bg-[#0D0D0B] text-white font-sans text-[10px] font-medium tracking-[0.16em] uppercase px-5 py-3.5 text-center hover:bg-[#2A2620] transition-colors duration-200"
              onClick={() => setMenuOpen(false)}
            >
              Shop Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}