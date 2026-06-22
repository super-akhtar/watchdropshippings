"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/app/context/CartContext";

export default function CartSidebar() {
  const {
    items,
    removeItem,
    updateQty,
    clearCart,
    totalItems,
    totalPrice,
    sidebarOpen,
    closeSidebar,
  } = useCart();
  const router = useRouter();
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const fmt = (n: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(n);

  const shipping = totalPrice >= 500 ? 0 : 15;
  const grandTotal = totalPrice + shipping;
  const freeShippingLeft = Math.max(0, 500 - totalPrice);
  const freeShippingPct = Math.min(100, (totalPrice / 500) * 100);

  // Close on Escape key
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeSidebar();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeSidebar]);

  return (
    <>
      {/* Overlay */}
      <div
        ref={overlayRef}
        onClick={closeSidebar}
        className={`fixed inset-0 z-[60] bg-black/40 backdrop-blur-[2px] transition-opacity duration-300 ${
          sidebarOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        ref={panelRef}
        className={`fixed top-0 right-0 h-full w-full max-w-[420px] z-[70] bg-white flex flex-col transition-transform duration-400 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          sidebarOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-label="Shopping cart"
        aria-modal="true"
      >

        {/* ── Header ── */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-black/[0.07] shrink-0">
          <div className="flex items-center gap-3">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9A7428" strokeWidth="1.5">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
            <h2 className="font-display text-[18px] font-light text-[#0D0D0B] tracking-[-0.01em]">
              Your Cart
            </h2>
            {totalItems > 0 && (
              <span className="font-sans text-[10px] text-[#7A7670] font-light">
                ({totalItems} {totalItems === 1 ? "item" : "items"})
              </span>
            )}
          </div>
          <button
            onClick={closeSidebar}
            className="w-9 h-9 flex items-center justify-center text-[#7A7670] hover:text-[#0D0D0B] hover:bg-black/[0.04] transition-colors duration-200"
            aria-label="Close cart"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* ── Free shipping progress ── */}
        {/* {totalItems > 0 && (
          <div className="px-6 py-3 bg-[#FAFAF7] border-b border-black/[0.05] shrink-0">
            {freeShippingLeft > 0 ? (
              <p className="font-sans text-[11px] text-[#7A7670] mb-2">
                Add{" "}
                <span className="text-[#9A7428] font-medium">{fmt(freeShippingLeft)}</span>{" "}
                more for free shipping
              </p>
            ) : (
              <p className="font-sans text-[11px] text-[#9A7428] font-medium mb-2">
                ✓ You qualify for free shipping!
              </p>
            )}
            <div className="w-full h-0.5 bg-black/[0.06] overflow-hidden">
              <div
                className="h-full bg-[#9A7428] transition-all duration-500"
                style={{ width: `${freeShippingPct}%` }}
              />
            </div>
          </div>
        )} */}

        {/* ── Items ── */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center gap-5">
            <div className="w-16 h-16 border border-black/[0.06] flex items-center justify-center bg-[#FAFAF7]">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#9A7428" strokeWidth="1.2" opacity="0.5">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
            </div>
            <div>
              <h3 className="font-display text-[18px] font-light text-[#0D0D0B] mb-2">
                Your cart is empty
              </h3>
              <p className="font-sans text-[12px] text-[#7A7670] font-light leading-relaxed">
                Explore the collection and find your perfect timepiece.
              </p>
            </div>
            <button
              onClick={closeSidebar}
              className="font-sans text-[10px] font-medium tracking-[0.2em] uppercase px-8 py-3.5 bg-[#0D0D0B] text-white hover:bg-[#2A2620] transition-colors duration-200"
            >
              Shop Collection
            </button>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto min-h-0 py-2">
            {items.map((item) => (
              <div
                key={item._id}
                className="flex gap-4 px-6 py-5 border-b border-black/[0.05] last:border-0 group"
              >
                {/* Image */}
                <Link
                  href={`/products/${item.slug}`}
                  onClick={closeSidebar}
                  className="shrink-0"
                >
                  <div className="relative w-20 h-24 bg-[#F5F3EE] overflow-hidden">
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      fill
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                      sizes="80px"
                    />
                  </div>
                </Link>

                {/* Info */}
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-sans text-[9px] text-[#9A7428] tracking-[0.28em] uppercase mb-1">
                        {item.collection}
                      </p>
                      <Link
                        href={`/products/${item.slug}`}
                        onClick={closeSidebar}
                        className="font-display text-[15px] font-light text-[#0D0D0B] hover:text-[#9A7428] transition-colors duration-200 leading-snug tracking-[-0.01em] block"
                      >
                        {item.name}
                      </Link>
                      <p className="font-sans text-[12px] text-[#7A7670] font-light mt-1">
                        {fmt(item.price)}
                      </p>
                    </div>
                    <button
                      onClick={() => removeItem(item._id)}
                      className="text-[#7A7670]/50 hover:text-red-400 transition-colors duration-200 shrink-0 mt-0.5"
                      aria-label={`Remove ${item.name}`}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </button>
                  </div>

                  {/* Qty + line total */}
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-black/[0.09]">
                      <button
                        onClick={() => updateQty(item._id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        className="w-8 h-8 flex items-center justify-center text-[#0D0D0B] hover:bg-[#0D0D0B] hover:text-white transition-colors duration-150 disabled:opacity-25 disabled:cursor-not-allowed"
                        aria-label="Decrease quantity"
                      >
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                      </button>
                      <span className="w-8 text-center font-sans text-[12px] text-[#0D0D0B] font-medium tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQty(item._id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center text-[#0D0D0B] hover:bg-[#0D0D0B] hover:text-white transition-colors duration-150"
                        aria-label="Increase quantity"
                      >
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <line x1="12" y1="5" x2="12" y2="19" />
                          <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                      </button>
                    </div>
                    <p className="font-sans text-[13px] text-[#0D0D0B] font-medium">
                      {fmt(item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* Clear all */}
            {items.length > 1 && (
              <div className="px-6 py-3">
                <button
                  onClick={clearCart}
                  className="font-sans text-[10px] tracking-[0.14em] uppercase text-[#7A7670]/60 hover:text-red-400 transition-colors duration-200 flex items-center gap-1.5"
                >
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6l-1 14H6L5 6M10 11v6M14 11v6M9 6V4h6v2" />
                  </svg>
                  Clear all
                </button>
              </div>
            )}
          </div>
        )}

        {/* ── Footer: totals + CTA ── */}
        {items.length > 0 && (
          <div className="shrink-0 border-t border-black/[0.07] bg-white px-6 py-6">

            {/* Totals */}
            <div className="flex flex-col gap-2.5 mb-5">
              <div className="flex justify-between items-center">
                <span className="font-sans text-[12px] text-[#7A7670] font-light">Subtotal</span>
                <span className="font-sans text-[12px] text-[#0D0D0B]">{fmt(totalPrice)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-sans text-[12px] text-[#7A7670] font-light">Shipping</span>
                <span className={`font-sans text-[12px] ${shipping === 0 ? "text-[#9A7428] font-medium" : "text-[#0D0D0B]"}`}>
                  {shipping === 0 ? "Free" : fmt(shipping)}
                </span>
              </div>
              <div className="h-px bg-black/[0.07] my-1" />
              <div className="flex justify-between items-center">
                <span className="font-sans text-[13px] font-medium text-[#0D0D0B]">Total</span>
                <span className="font-display text-[22px] font-light text-[#0D0D0B]">{fmt(grandTotal)}</span>
              </div>
            </div>

            {/* CTAs */}
            <button
              onClick={() => {
                closeSidebar();
                router.push("/checkout");
              }}
              className="w-full font-sans text-[10px] font-medium tracking-[0.2em] uppercase py-4 bg-[#0D0D0B] text-white hover:bg-[#2A2620] transition-colors duration-300 mb-2.5"
            >
              Proceed to Checkout
            </button>
            <button
              onClick={closeSidebar}
              className="w-full font-sans text-[10px] font-medium tracking-[0.2em] uppercase py-3.5 border border-black/[0.12] text-[#0D0D0B] hover:bg-[#0D0D0B] hover:text-white hover:border-[#0D0D0B] transition-all duration-300"
            >
              Continue Shopping
            </button>

            {/* Trust */}
            <div className="mt-5 flex items-center justify-center gap-5">
              {[
                { icon: "🔒", label: "Secure" },
                { icon: "↩", label: "30-Day Returns" },
                { icon: "🛡", label: "2yr Warranty" },
              ].map((t) => (
                <div key={t.label} className="flex items-center gap-1.5">
                  <span className="text-[11px]" aria-hidden="true">{t.icon}</span>
                  <span className="font-sans text-[9px] text-[#7A7670] tracking-[0.1em] uppercase">{t.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}