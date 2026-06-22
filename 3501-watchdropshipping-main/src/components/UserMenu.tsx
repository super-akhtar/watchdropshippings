"use client";

import { useState, useRef, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import Image from "next/image";

export default function UserMenu() {
  const { data: session, status } = useSession();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  if (status === "loading") {
    return <div className="w-8 h-8 rounded-full bg-black/[0.04] animate-pulse" />;
  }

  if (!session) {
    return (
      <Link
        href="/login"
        className="font-sans text-[11px] tracking-[0.14em] uppercase text-[#7A7670] hover:text-[#0D0D0B] transition-colors duration-200"
      >
        Sign In
      </Link>
    );
  }

  const initials = session.user?.name
    ? session.user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : session.user?.email?.[0].toUpperCase() ?? "U";

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 group"
        aria-label="User menu"
        aria-expanded={open}
      >
        {session.user?.image ? (
          <Image
            src={session.user.image}
            alt={session.user.name ?? "User"}
            width={32}
            height={32}
            className="rounded-full border border-black/[0.08]"
          />
        ) : (
          <div className="w-8 h-8 rounded-full bg-[#0D0D0B] flex items-center justify-center text-white font-sans text-[10px] font-medium tracking-wide">
            {initials}
          </div>
        )}
        <svg
          width="10"
          height="10"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className={`text-[#7A7670] transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-3 w-56 bg-white border border-black/[0.08] z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-1 group-hover:translate-y-0">
          <div className="px-4 py-3 border-b border-black/[0.06]">
            <p className="font-sans text-[12px] font-medium text-[#0D0D0B] truncate">
              {session.user?.name ?? "User"}
            </p>
            <p className="font-sans text-[11px] text-[#7A7670] font-light truncate mt-0.5">
              {session.user?.email}
            </p>
          </div>

          <div className="py-1.5">
            {[{ label: "My Orders", href: "/orders" }].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block px-4 py-2 font-sans text-[11px] tracking-[0.1em] uppercase text-[#3A3830] hover:text-[#0D0D0B] hover:bg-black/[0.03] transition-colors duration-150"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="border-t border-black/[0.06] py-1.5">
            <button
              onClick={() => {
                setOpen(false);
                signOut({ callbackUrl: "/" });
              }}
              className="w-full text-left px-4 py-2 font-sans text-[11px] tracking-[0.1em] uppercase text-red-500 hover:bg-black/[0.03] transition-colors duration-150"
            >
              Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}