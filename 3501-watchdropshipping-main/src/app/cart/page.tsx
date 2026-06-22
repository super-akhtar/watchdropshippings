"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/app/context/CartContext";
import { useRouter } from "next/navigation";

function EmptyCart() {
  return (
    <div className="flex flex-col items-center justify-center py-32 text-center px-6">
      <div className="w-20 h-20 border border-black/[0.08] flex items-center justify-center mb-8 bg-white">
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#9A7428"
          strokeWidth="1.2"
          opacity="0.6"
        >
          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <path d="M16 10a4 4 0 01-8 0" />
        </svg>
      </div>
      <h2 className="font-display text-[clamp(1.8rem,4vw,2.5rem)] font-light text-[#0D0D0B] mb-3">
        Your cart is empty
      </h2>
      <p className="font-sans text-[14px] text-[#7A7670] font-light leading-[1.7] max-w-sm mb-10">
        You haven&apos;t added any timepieces yet. Explore the collection and
        find your perfect watch.
      </p>
      <Link
        href="/#collection"
        className="font-sans text-[10px] font-medium tracking-[0.2em] uppercase px-10 py-4 bg-[#0D0D0B] text-white hover:bg-[#2A2620] transition-colors duration-300"
      >
        Explore Collection
      </Link>
    </div>
  );
}

function CartRow({
  item,
  onRemove,
  onUpdateQty,
}: {
  item: ReturnType<typeof useCart>["items"][0];
  onRemove: (id: string) => void;
  onUpdateQty: (id: string, qty: number) => void;
}) {
  const lineTotal = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(item.price * item.quantity);
  const unitPrice = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(item.price);

  return (
    <div className="flex gap-6 py-8 border-b border-black/[0.06] last:border-0">
      <Link href={`/products/${item.slug}`} className="shrink-0 group">
        <div className="relative w-28 h-32 bg-[#F5F3EE] overflow-hidden">
          <Image
            src={item.imageUrl}
            alt={item.name}
            fill
            className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
            sizes="112px"
          />
        </div>
      </Link>
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-sans text-[9px] text-[#9A7428] tracking-[0.3em] uppercase mb-1.5">
              {item.collection} Collection
            </p>
            <Link
              href={`/products/${item.slug}`}
              className="font-display text-[20px] font-light text-[#0D0D0B] hover:text-[#9A7428] transition-colors duration-300 leading-snug tracking-[-0.01em] heading"
            >
              {item.name}
            </Link>
            <p className="font-sans text-[13px] text-[#7A7670] font-light mt-1">
              {unitPrice} each
            </p>
          </div>
          <p className="font-sans text-[15px] text-[#0D0D0B] font-medium shrink-0">
            {lineTotal}
          </p>
        </div>
        <div className="flex items-center justify-between mt-6">
          <div className="flex items-center border border-black/[0.08]">
            <button
              onClick={() => onUpdateQty(item._id, item.quantity - 1)}
              disabled={item.quantity <= 1}
              className="w-10 h-10 flex items-center justify-center text-[#0D0D0B] hover:bg-[#0D0D0B] hover:text-white transition-colors duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
              aria-label="Decrease quantity"
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </button>
            <span className="w-10 text-center text-[13px] text-[#0D0D0B] tabular-nums font-medium">
              {item.quantity}
            </span>
            <button
              onClick={() => onUpdateQty(item._id, item.quantity + 1)}
              className="w-10 h-10 flex items-center justify-center text-[#0D0D0B] hover:bg-[#0D0D0B] hover:text-white transition-colors duration-200"
              aria-label="Increase quantity"
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </button>
          </div>
          <button
            onClick={() => onRemove(item._id)}
            className="font-sans text-[10px] tracking-[0.14em] uppercase text-[#7A7670] hover:text-red-500 transition-colors duration-200 flex items-center gap-1.5"
            aria-label={`Remove ${item.name}`}
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14H6L5 6M10 11v6M14 11v6M9 6V4h6v2" />
            </svg>
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}

export default function CartPage() {
  const { items, removeItem, updateQty, clearCart, totalItems, totalPrice } =
    useCart();
  const formattedTotal = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(totalPrice);
  const shipping = totalPrice >= 500 ? 0 : 15;
  const formattedShipping = shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`;
  const grandTotal = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(totalPrice + shipping);
  const router = useRouter();

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white pt-20">
        {/* ── Header ── */}
        <div className="border-b border-black/[0.06] bg-white">
          <div className="max-w-[1500px] mx-auto px-4 md:px-8 py-8 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="block w-6 h-px bg-[#9A7428]" />
                <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-[#9A7428]">
                  Your Order
                </p>
              </div>
              <h1 className="font-display font-light leading-[1.05] tracking-[-0.01em] text-[#0D0D0B]" style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)" }}>
                Shopping Cart
                {totalItems > 0 && (
                  <span className="font-sans text-[14px] font-light text-[#7A7670] ml-3">
                    ({totalItems} {totalItems === 1 ? "item" : "items"})
                  </span>
                )}
              </h1>
            </div>
            <Link
              href="/#collection"
              className="hidden sm:flex items-center gap-2 font-sans text-[10px] tracking-[0.2em] uppercase text-[#7A7670] hover:text-[#0D0D0B] transition-colors duration-200"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
              Continue Shopping
            </Link>
          </div>
        </div>

        {items.length === 0 ? (
          <EmptyCart />
        ) : (
          <div className="max-w-[1500px] mx-auto px-4 md:px-8 py-12 md:py-16">
            <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
              {/* ── Cart Items ── */}
              <div className="lg:col-span-2">
                <div className="bg-white">
                  {items.map((item) => (
                    <CartRow
                      key={item._id}
                      item={item}
                      onRemove={removeItem}
                      onUpdateQty={updateQty}
                    />
                  ))}
                </div>
                <button
                  onClick={clearCart}
                  className="mt-6 font-sans text-[10px] tracking-[0.14em] uppercase text-[#7A7670] hover:text-red-500 transition-colors duration-200 flex items-center gap-2"
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6l-1 14H6L5 6M10 11v6M14 11v6M9 6V4h6v2" />
                  </svg>
                  Clear Entire Cart
                </button>
              </div>

              {/* ── Order Summary ── */}
              <div className="lg:col-span-1">
                <div className="bg-[#FAFAF7] border border-black/[0.06] p-8 sticky top-28">
                  <h2 className="font-display text-[20px] font-light text-[#0D0D0B] mb-8 tracking-[-0.01em]">
                    Order Summary
                  </h2>
                  <div className="flex flex-col gap-5 mb-8">
                    <div className="flex justify-between items-center">
                      <span className="font-sans text-[13px] text-[#7A7670] font-light">
                        Subtotal ({totalItems} {totalItems === 1 ? "item" : "items"})
                      </span>
                      <span className="font-sans text-[13px] text-[#0D0D0B] font-medium">
                        {formattedTotal}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-sans text-[13px] text-[#7A7670] font-light">
                        Shipping
                      </span>
                      <span
                        className={`font-sans text-[13px] font-medium ${shipping === 0 ? "text-[#9A7428]" : "text-[#0D0D0B]"}`}
                      >
                        {formattedShipping}
                      </span>
                    </div>
                    {shipping > 0 && (
                      <div className="bg-white border border-black/[0.06] px-4 py-3 mt-1">
                        <p className="font-sans text-[11px] text-[#7A7670] leading-relaxed">
                          Add{" "}
                          <span className="text-[#9A7428] font-medium">
                            ${(500 - totalPrice).toFixed(2)}
                          </span>{" "}
                          more for free global shipping.
                        </p>
                      </div>
                    )}
                    <div className="h-px bg-black/[0.08] mt-2" />
                    <div className="flex justify-between items-center pt-2">
                      <span className="font-sans text-[13px] font-medium text-[#0D0D0B]">
                        Total
                      </span>
                      <span className="font-display text-[24px] font-light text-[#0D0D0B]">
                        {grandTotal}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => router.push("/checkout")}
                    className="w-full font-sans text-[10px] font-medium tracking-[0.2em] uppercase py-4 bg-[#0D0D0B] text-white hover:bg-[#2A2620] transition-colors duration-300 mb-3"
                  >
                    Proceed to Checkout
                  </button>
                  <Link
                    href="/#collection"
                    className="w-full py-4 border border-black/[0.12] text-[#0D0D0B] font-sans text-[10px] font-medium tracking-[0.2em] uppercase flex items-center justify-center hover:bg-[#0D0D0B] hover:border-[#0D0D0B] hover:text-white transition-all duration-300"
                  >
                    Continue Shopping
                  </Link>

                  <div className="mt-10 pt-8 border-t border-black/[0.08] flex flex-col gap-4">
                    {[
                      {
                        icon: (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                            <path d="M7 11V7a5 5 0 0110 0v4" />
                          </svg>
                        ),
                        label: "Secure checkout",
                      },
                      {
                        icon: (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <polyline points="1 4 1 10 7 10" />
                            <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
                          </svg>
                        ),
                        label: "30-day hassle-free returns",
                      },
                      {
                        icon: (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                          </svg>
                        ),
                        label: "2-year warranty on all watches",
                      },
                    ].map((t) => (
                      <div key={t.label} className="flex items-center gap-3">
                        <span className="text-[#9A7428] shrink-0" aria-hidden="true">
                          {t.icon}
                        </span>
                        <span className="font-sans text-[11px] text-[#7A7670] font-light">
                          {t.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}