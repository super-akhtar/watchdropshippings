"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import type { SanityOrder } from "@/sanity/lib/queries";

// ─── Status badge ─────────────────────────────────────────────────────────────
function StatusBadge({ status }: { status: SanityOrder["status"] }) {
  const styles: Record<string, string> = {
    pending: "bg-[#9A7428]/5 text-[#9A7428] border-black/[0.06]",
    confirmed: "bg-[#0D0D0B]/5 text-[#0D0D0B] border-black/[0.06]",
    processing: "bg-[#0D0D0B]/5 text-[#0D0D0B] border-black/[0.06]",
    shipped: "bg-[#0D0D0B]/5 text-[#0D0D0B] border-black/[0.06]",
    delivered: "bg-[#9A7428]/5 text-[#9A7428] border-black/[0.06]",
    cancelled: "bg-red-500/5 text-red-600 border-black/[0.06]",
    refunded: "bg-black/[0.03] text-[#7A7670] border-black/[0.06]",
  };

  return (
    <span
      className={`font-sans text-[9px] font-medium tracking-[0.22em] uppercase px-3 py-1.5 border ${
        styles[status] ?? styles.pending
      }`}
    >
      {status}
    </span>
  );
}

// ─── Status timeline ──────────────────────────────────────────────────────────
const STATUS_STEPS = ["confirmed", "processing", "shipped", "delivered"];

function OrderTimeline({ status }: { status: SanityOrder["status"] }) {
  if (status === "cancelled" || status === "refunded") return null;

  const currentIdx = STATUS_STEPS.indexOf(status);

  return (
    <div className="flex items-center gap-0 mt-4">
      {STATUS_STEPS.map((s, i) => (
        <div key={s} className="flex items-center flex-1 last:flex-none">
          <div className="flex flex-col items-center">
            <div
              className={`w-2.5 h-2.5 rounded-full border-2 transition-colors duration-300 ${
                i <= currentIdx
                  ? "bg-[#0D0D0B] border-[#0D0D0B]"
                  : "bg-white border-black/[0.12]"
              }`}
            />
            <span
              className={`font-sans text-[8px] tracking-[0.22em] uppercase mt-2 whitespace-nowrap ${
                i <= currentIdx
                  ? "text-[#0D0D0B] font-medium"
                  : "text-[#7A7670] font-light"
              }`}
            >
              {s}
            </span>
          </div>
          {i < STATUS_STEPS.length - 1 && (
            <div
              className={`flex-1 h-px mx-2 transition-colors duration-300 ${
                i < currentIdx ? "bg-[#0D0D0B]" : "bg-black/[0.08]"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}

// ─── Single order card ────────────────────────────────────────────────────────
function OrderCard({
  order,
  expanded,
  onToggle,
}: {
  order: SanityOrder;
  expanded: boolean;
  onToggle: () => void;
}) {
  const fmt = (n: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(n);

  const date = new Date(order.placedAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="bg-[#FAFAF7] border border-black/[0.06] overflow-hidden hover:border-black/[0.12] transition-all duration-300">
      {/* ── Order header ── */}
      <button
        onClick={onToggle}
        className="w-full px-6 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white transition-colors duration-200 text-left"
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
          <div>
            <p className="font-sans text-[9px] text-[#7A7670] tracking-[0.3em] uppercase mb-1.5">
              Order ID
            </p>
            <p className="font-sans text-[13px] text-[#0D0D0B] font-medium font-mono">
              {order.orderId}
            </p>
          </div>
          <div className="hidden sm:block w-px h-8 bg-black/[0.08]" />
          <div>
            <p className="font-sans text-[9px] text-[#7A7670] tracking-[0.3em] uppercase mb-1.5">
              Placed
            </p>
            <p className="font-sans text-[13px] text-[#0D0D0B] font-light">
              {date}
            </p>
          </div>
          <div className="hidden sm:block w-px h-8 bg-black/[0.08]" />
          <div>
            <p className="font-sans text-[9px] text-[#7A7670] tracking-[0.3em] uppercase mb-1.5">
              Items
            </p>
            <p className="font-sans text-[13px] text-[#0D0D0B] font-light">
              {order.items.reduce((sum, i) => sum + i.quantity, 0)} watches
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="font-sans text-[9px] text-[#7A7670] tracking-[0.3em] uppercase mb-1.5">
              Total
            </p>
            <p className="font-display text-[20px] font-light text-[#0D0D0B]">
              {fmt(order.total)}
            </p>
          </div>
          <StatusBadge status={order.status} />
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className={`text-[#7A7670] transition-transform duration-300 shrink-0 ${
              expanded ? "rotate-180" : ""
            }`}
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </button>

      {/* ── Expanded details ── */}
      {expanded && (
        <div className="border-t border-black/[0.06] px-6 py-8 bg-white">
          {/* Timeline */}
          <OrderTimeline status={order.status} />

          <div className="grid lg:grid-cols-3 gap-10 mt-10">
            {/* ── Items ── */}
            <div className="lg:col-span-2">
              <h3 className="font-sans text-[9px] text-[#7A7670] tracking-[0.3em] uppercase mb-5">
                Items Ordered
              </h3>
              <div className="flex flex-col gap-4">
                {order.items.map((item, i) => (
                  <div
                    key={i}
                    className="flex gap-5 p-5 bg-[#FAFAF7] border border-black/[0.06] hover:border-black/[0.12] transition-colors duration-200"
                  >
                    <div className="relative w-16 h-16 shrink-0 bg-white overflow-hidden">
                      {item.imageUrl ? (
                        <Image
                          src={item.imageUrl}
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes="64px"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[#7A7670]/30 text-xs">
                          ◆
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <p className="font-sans text-[9px] text-[#9A7428] tracking-[0.3em] uppercase mb-1">
                          {item.collection} Collection
                        </p>
                        <Link
                          href={`/products/${item.slug}`}
                          className="font-display text-[16px] font-light text-[#0D0D0B] hover:text-[#9A7428] transition-colors duration-300 leading-snug tracking-[-0.01em] heading"
                        >
                          {item.name}
                        </Link>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <p className="font-sans text-[12px] text-[#7A7670] font-light">
                          Qty: {item.quantity}
                        </p>
                        <p className="font-sans text-[14px] text-[#0D0D0B] font-medium">
                          {fmt(item.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ── Summary + shipping ── */}
            <div className="flex flex-col gap-8">
              {/* Cost breakdown */}
              <div>
                <h3 className="font-sans text-[9px] text-[#7A7670] tracking-[0.3em] uppercase mb-5">
                  Payment
                </h3>
                <div className="bg-[#FAFAF7] border border-black/[0.06] p-5 flex flex-col gap-3">
                  <div className="flex justify-between font-sans text-[13px] font-light text-[#7A7670]">
                    <span>Subtotal</span>
                    <span className="text-[#0D0D0B] font-medium">
                      {fmt(order.subtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between font-sans text-[13px] font-light text-[#7A7670]">
                    <span>Shipping</span>
                    <span
                      className={
                        order.shippingCost === 0
                          ? "text-[#9A7428] font-medium"
                          : "text-[#0D0D0B] font-medium"
                      }
                    >
                      {order.shippingCost === 0
                        ? "Free"
                        : fmt(order.shippingCost)}
                    </span>
                  </div>
                  <div className="flex justify-between font-sans text-[13px] font-light text-[#7A7670]">
                    <span>Tax</span>
                    <span className="text-[#0D0D0B] font-medium">
                      {fmt(order.tax)}
                    </span>
                  </div>
                  <div className="h-px bg-black/[0.08] my-1" />
                  <div className="flex justify-between items-center pt-1">
                    <span className="font-sans text-[13px] font-medium text-[#0D0D0B]">
                      Total
                    </span>
                    <span className="font-display text-[20px] font-light text-[#0D0D0B]">
                      {fmt(order.total)}
                    </span>
                  </div>
                  {order.payment?.last4 && (
                    <p className="font-sans text-[11px] text-[#7A7670] font-light mt-2 pt-3 border-t border-black/[0.06]">
                      Paid with {order.payment.cardType?.toUpperCase()} ending
                      in {order.payment.last4}
                    </p>
                  )}
                </div>
              </div>

              {/* Shipping address */}
              {order.shipping && (
                <div>
                  <h3 className="font-sans text-[9px] text-[#7A7670] tracking-[0.3em] uppercase mb-5">
                    Shipping To
                  </h3>
                  <div className="bg-[#FAFAF7] border border-black/[0.06] p-5">
                    <p className="font-sans text-[13px] font-medium text-[#0D0D0B] mb-2">
                      {order.shipping.firstName} {order.shipping.lastName}
                    </p>
                    <p className="font-sans text-[13px] text-[#7A7670] font-light leading-[1.7]">
                      {order.shipping.address}
                      <br />
                      {order.shipping.city}, {order.shipping.state}{" "}
                      {order.shipping.zip}
                      <br />
                      {order.shipping.country}
                    </p>
                    <p className="font-sans text-[12px] text-[#9A7428] font-light mt-3 pt-3 border-t border-black/[0.06]">
                      {order.shipping.email}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function OrdersPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [orders, setOrders] = useState<SanityOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/orders");
    }
  }, [status, router]);

  useEffect(() => {
    if (status !== "authenticated") return;

    async function fetchOrders() {
      try {
        const res = await fetch("/api/orders");
        if (!res.ok) throw new Error("Failed to fetch orders");
        const data = await res.json();
        setOrders(data.orders ?? []);
      } catch {
        setError("Could not load your orders. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchOrders();
  }, [status]);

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
                  Your Account
                </p>
              </div>
              <h1 className="font-display font-light leading-[1.05] tracking-[-0.01em] text-[#0D0D0B]" style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)" }}>
                My Orders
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

        <div className="max-w-[1500px] mx-auto px-4 md:px-8 py-12 md:py-16">
          {/* ── Loading ── */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-24 gap-4">
              <div className="w-10 h-10 border-2 border-black/[0.06] border-t-[#0D0D0B] rounded-full animate-spin" />
              <p className="font-sans text-[14px] text-[#7A7670] font-light">
                Loading your orders…
              </p>
            </div>
          )}

          {/* ── Error ── */}
          {!loading && error && (
            <div className="max-w-md mx-auto py-16 text-center">
              <p className="font-sans text-[14px] text-red-500 font-light mb-6">
                {error}
              </p>
              <button
                onClick={() => window.location.reload()}
                className="font-sans text-[10px] font-medium tracking-[0.2em] uppercase px-8 py-4 bg-[#0D0D0B] text-white hover:bg-[#2A2620] transition-colors duration-300"
              >
                Try Again
              </button>
            </div>
          )}

          {/* ── Empty ── */}
          {!loading && !error && orders.length === 0 && (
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
                  <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
                  <rect x="9" y="3" width="6" height="4" rx="1" />
                  <line x1="9" y1="12" x2="15" y2="12" />
                  <line x1="9" y1="16" x2="13" y2="16" />
                </svg>
              </div>
              <h2 className="font-display text-[clamp(1.8rem,4vw,2.5rem)] font-light text-[#0D0D0B] mb-3">
                No orders yet
              </h2>
              <p className="font-sans text-[14px] text-[#7A7670] font-light leading-[1.7] max-w-sm mb-10">
                You haven&apos;t placed any orders yet. Browse our collection and
                find your perfect timepiece.
              </p>
              <Link
                href="/#collection"
                className="font-sans text-[10px] font-medium tracking-[0.2em] uppercase px-10 py-4 bg-[#0D0D0B] text-white hover:bg-[#2A2620] transition-colors duration-300"
              >
                Shop Collection
              </Link>
            </div>
          )}

          {/* ── Orders list ── */}
          {!loading && !error && orders.length > 0 && (
            <div className="flex flex-col gap-4">
              <p className="font-sans text-[13px] text-[#7A7670] font-light mb-2">
                {orders.length} {orders.length === 1 ? "order" : "orders"} found
              </p>
              {orders.map((order) => (
                <OrderCard
                  key={order._id}
                  order={order}
                  expanded={expandedId === order._id}
                  onToggle={() =>
                    setExpandedId(expandedId === order._id ? null : order._id)
                  }
                />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}