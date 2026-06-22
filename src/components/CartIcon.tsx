"use client";

import { useCart } from "@/app/context/CartContext";

export default function CartIcon() {
  const { totalItems, openSidebar } = useCart();

  return (
    <button
      onClick={openSidebar}
      className="relative text-[#3A3830] hover:text-[#0D0D0B] transition-colors duration-200"
      aria-label={`Open cart — ${totalItems} item${totalItems !== 1 ? "s" : ""}`}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 01-8 0" />
      </svg>
      {totalItems > 0 && (
        <span className="absolute -top-2 -right-2 w-4 h-4 bg-[#9A7428] text-white text-[9px] font-bold rounded-full flex items-center justify-center leading-none">
          {totalItems > 9 ? "9+" : totalItems}
        </span>
      )}
    </button>
  );
}