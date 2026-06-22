"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useSession } from "next-auth/react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/app/context/CartContext";

function formatCardNumber(value: string) {
  return value
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(.{4})/g, "$1 ")
    .trim();
}

function formatExpiry(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return digits;
}

function formatCVV(value: string) {
  return value.replace(/\D/g, "").slice(0, 4);
}

function detectCardType(number: string): "visa" | "mastercard" | "amex" | null {
  const n = number.replace(/\s/g, "");
  if (/^4/.test(n)) return "visa";
  if (/^5[1-5]/.test(n)) return "mastercard";
  if (/^3[47]/.test(n)) return "amex";
  return null;
}

function CardTypeIcon({
  type,
}: {
  type: "visa" | "mastercard" | "amex" | null;
}) {
  if (!type) return null;
  return (
    <span className="font-sans text-[12px] font-medium tracking-[0.22em] uppercase text-[#12A7428] border border-black/[0.08] px-2 py-0.5">
      {type === "visa" ? "VISA" : type === "mastercard" ? "MC" : "AMEX"}
    </span>
  );
}

type Step = "shipping" | "payment" | "processing" | "success";

export default function CheckoutPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const { items, totalPrice, totalItems, clearCart } = useCart();
  const [step, setStep] = useState<Step>("shipping");
  const [orderId] = useState(`TMP-${Date.now().toString().slice(-6)}`);
  const [orderError, setOrderError] = useState("");

  const [shipping, setShipping] = useState({
    firstName: session?.user?.name?.split(" ")[0] ?? "",
    lastName: session?.user?.name?.split(" ").slice(1).join(" ") ?? "",
    email: session?.user?.email ?? "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "US",
  });

  const [payment, setPayment] = useState({
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",
  });

  const [paymentError, setPaymentError] = useState("");

  const shippingCost = totalPrice >= 500 ? 0 : 15;
  const tax = totalPrice * 0.08;
  const grandTotal = totalPrice + shippingCost + tax;

  const fmt = (n: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(n);

  if (items.length === 0 && step !== "success") {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-white pt-20 flex items-center justify-center">
          <div className="text-center px-6">
            <h1 className="font-display text-[clamp(1.8rem,4vw,2.5rem)] font-light text-[#0D0D0B] mb-4">
              Nothing to checkout
            </h1>
            <p className="font-sans text-[14px] text-[#7A7670] font-light mb-8">
              Your cart is empty.
            </p>
            <Link
              href="/#collection"
              className="font-sans text-[10px] font-medium tracking-[0.2em] uppercase px-8 py-4 bg-[#0D0D0B] text-white hover:bg-[#2A2620] transition-colors duration-300"
            >
              Shop Collection
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  function handleShipping(e: React.FormEvent) {
    e.preventDefault();
    setStep("payment");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handlePayment(e: React.FormEvent) {
    e.preventDefault();
    setPaymentError("");
    setOrderError("");

    const raw = payment.cardNumber.replace(/\s/g, "");

    if (raw.length < 16) {
      setPaymentError("Please enter a valid 16-digit card number.");
      return;
    }
    if (!payment.expiry.includes("/") || payment.expiry.length < 5) {
      setPaymentError("Please enter a valid expiry date (MM/YY).");
      return;
    }
    if (payment.cvv.length < 3) {
      setPaymentError("Please enter a valid CVV.");
      return;
    }
    if (!payment.cardName.trim()) {
      setPaymentError("Please enter the name on your card.");
      return;
    }

    if (raw === "4000000000000002") {
      setPaymentError("Your card was declined. Please try a different card.");
      return;
    }

    setStep("processing");
    window.scrollTo({ top: 0, behavior: "smooth" });

    await new Promise((r) => setTimeout(r, 2800));

    try {
      const cardType = detectCardType(payment.cardNumber);
      const last4 = raw.slice(-4);

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId,
          items: items.map((item) => ({
            productId: item._id,
            name: item.name,
            slug: item.slug,
            price: item.price,
            quantity: item.quantity,
            collection: item.collection,
            imageUrl: item.imageUrl,
          })),
          shipping,
          payment: {
            method: "card",
            last4,
            cardType: cardType ?? "unknown",
            status: "paid",
          },
          subtotal: totalPrice,
          shippingCost,
          tax,
          total: grandTotal,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        setOrderError(data.error ?? "Failed to save order.");
      }
    } catch (err) {
      console.error("Order save error:", err);
      setOrderError(
        "Order placed but could not be saved. Contact support with ID: " +
          orderId,
      );
    }

    clearCart();
    setStep("success");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const cardType = detectCardType(payment.cardNumber);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white pt-[10vh]">
        {/* ── Header ── */}
        <div className="">
          <div className="max-w-[1500px] mx-auto px-4 md:px-8 py-6">
            {step !== "success" && step !== "processing" && (
              <div className="flex items-center gap-4">
                {(["shipping", "payment"] as const).map((s, i) => (
                  <div key={s} className="flex items-center gap-4">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center font-sans text-[10px] font-medium tracking-[0.14em] transition-all duration-300 ${
                          step === s
                            ? "bg-[#0D0D0B] text-white"
                            : i === 0 && step === "payment"
                              ? "bg-[#12A7428]/10 text-[#12A7428]"
                              : "bg-black/[0.04] text-[#7A7670]"
                        }`}
                      >
                        {i === 0 && step === "payment" ? "✓" : i + 1}
                      </div>
                      <span
                        className={`font-sans text-[10px] tracking-[0.2em] uppercase ${
                          step === s
                            ? "text-[#0D0D0B] font-medium"
                            : "text-[#7A7670] font-light"
                        }`}
                      >
                        {s}
                      </span>
                    </div>
                    {i === 0 && <div className="w-10 h-px bg-black/[0.08]" />}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ── Processing ── */}
        {step === "processing" && (
          <div className="flex flex-col items-center justify-center py-40 px-6 text-center">
            <div className="w-16 h-16 border-2 border-black/[0.06] border-t-[#0D0D0B] rounded-full animate-spin mb-8" />
            <h2 className="font-display text-[24px] font-light text-[#0D0D0B] mb-2">
              Processing Payment
            </h2>
            <p className="font-sans text-[14px] text-[#7A7670] font-light">
              Please wait while we confirm your order…
            </p>
          </div>
        )}

        {/* ── Success ── */}
        {step === "success" && (
          <div className="max-w-lg mx-auto py-24 px-6 text-center">
            <div className="w-20 h-20 bg-[#12A7428]/5 border border-[#12A7428]/20 rounded-full flex items-center justify-center mx-auto mb-8">
              <svg
                width="36"
                height="36"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#12A7428"
                strokeWidth="2"
              >
                <polyline points="20 6 12 17 4 12" />
              </svg>
            </div>

            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="block w-6 h-px bg-[#12A7428]" />
              <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-[#12A7428]">
                Order Confirmed
              </p>
              <span className="block w-6 h-px bg-[#12A7428]" />
            </div>

            <h1 className="font-display text-[clamp(2rem,5vw,3rem)] font-light text-[#0D0D0B] mb-4">
              Thank <span className="italic text-[#12A7428]">You!</span>
            </h1>

            <p className="font-sans text-[14px] text-[#7A7670] font-light leading-[1.7] mb-2">
              Your order{" "}
              <span className="text-[#0D0D0B] font-medium">{orderId}</span> has
              been placed.
            </p>
            <p className="font-sans text-[14px] text-[#7A7670] font-light mb-6">
              Confirmation sent to{" "}
              <span className="text-[#0D0D0B] font-medium">
                {shipping.email}
              </span>
            </p>

            {orderError && (
              <div className="mb-6 px-4 py-3 bg-[#12A7428]/5 border border-[#12A7428]/20 text-[#12A7428] font-sans text-[13px] font-light">
                {orderError}
              </div>
            )}

            <div className="bg-[#FAFAF7] border border-black/[0.06] p-6 text-left mb-8">
              <h3 className="font-display text-[18px] font-light text-[#0D0D0B] mb-5 tracking-[-0.01em]">
                Order Summary
              </h3>
              <div className="flex flex-col gap-3">
                <div className="flex justify-between font-sans text-[13px] font-light text-[#7A7670]">
                  <span>Subtotal</span>
                  <span>{fmt(totalPrice)}</span>
                </div>
                <div className="flex justify-between font-sans text-[13px] font-light text-[#7A7670]">
                  <span>Shipping</span>
                  <span>{shippingCost === 0 ? "Free" : fmt(shippingCost)}</span>
                </div>
                <div className="flex justify-between font-sans text-[13px] font-light text-[#7A7670]">
                  <span>Tax (8%)</span>
                  <span>{fmt(tax)}</span>
                </div>
                <div className="h-px bg-black/[0.08] my-2" />
                <div className="flex justify-between items-center">
                  <span className="font-sans text-[13px] font-medium text-[#0D0D0B]">
                    Total Paid
                  </span>
                  <span className="font-display text-[22px] font-light text-[#0D0D0B]">
                    {fmt(grandTotal)}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {session && (
                <Link
                  href="/orders"
                  className="w-full font-sans text-[10px] font-medium tracking-[0.2em] uppercase py-4 bg-[#0D0D0B] text-white hover:bg-[#2A2620] transition-colors duration-300 text-center"
                >
                  View My Orders
                </Link>
              )}
              <Link
                href="/"
                className={`w-full font-sans text-[10px] font-medium tracking-[0.2em] uppercase py-4 transition-all duration-300 text-center ${
                  session
                    ? "border border-black/[0.12] text-[#0D0D0B] hover:bg-[#0D0D0B] hover:border-[#0D0D0B] hover:text-white"
                    : "bg-[#0D0D0B] text-white hover:bg-[#2A2620]"
                }`}
              >
                Back to Home
              </Link>
              <Link
                href="/#collection"
                className="w-full border border-black/[0.12] text-[#0D0D0B] font-sans text-[10px] font-medium tracking-[0.2em] uppercase py-4 hover:bg-[#0D0D0B] hover:border-[#0D0D0B] hover:text-white transition-all duration-300 text-center"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        )}

        {/* ── Forms ── */}
        {(step === "shipping" || step === "payment") && (
          <div className="max-w-[1500px] mx-auto px-4 md:px-8 py-12 md:py-16">
            <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
              {/* ── Left: Form ── */}
              <div className="lg:col-span-2">
                {/* Shipping */}
                {step === "shipping" && (
                  <form
                    onSubmit={handleShipping}
                    className="flex flex-col gap-8"
                  >
                    <div>
                      <h2 className="font-display text-[clamp(1.5rem,3vw,2rem)] font-light text-[#0D0D0B] mb-8 tracking-[-0.01em]">
                        Shipping Information
                      </h2>

                      <div className="grid sm:grid-cols-2 gap-5 mb-5">
                        <div>
                          <label className="block font-sans text-[12px] text-[#7A7670] tracking-[0.3em] uppercase mb-2">
                            First Name
                          </label>
                          <input
                            type="text"
                            required
                            value={shipping.firstName}
                            onChange={(e) =>
                              setShipping({
                                ...shipping,
                                firstName: e.target.value,
                              })
                            }
                            placeholder="John"
                            className="w-full bg-white border border-black/[0.08] text-[#0D0D0B] font-sans text-[13px] font-light px-4 py-3 placeholder:text-[#7A7670]/40 focus:outline-none focus:border-[#0D0D0B] transition-colors duration-200"
                          />
                        </div>
                        <div>
                          <label className="block font-sans text-[12px] text-[#7A7670] tracking-[0.3em] uppercase mb-2">
                            Last Name
                          </label>
                          <input
                            type="text"
                            required
                            value={shipping.lastName}
                            onChange={(e) =>
                              setShipping({
                                ...shipping,
                                lastName: e.target.value,
                              })
                            }
                            placeholder="Doe"
                            className="w-full bg-white border border-black/[0.08] text-[#0D0D0B] font-sans text-[13px] font-light px-4 py-3 placeholder:text-[#7A7670]/40 focus:outline-none focus:border-[#0D0D0B] transition-colors duration-200"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-5 mb-5">
                        <div>
                          <label className="block font-sans text-[12px] text-[#7A7670] tracking-[0.3em] uppercase mb-2">
                            Email
                          </label>
                          <input
                            type="email"
                            required
                            value={shipping.email}
                            onChange={(e) =>
                              setShipping({
                                ...shipping,
                                email: e.target.value,
                              })
                            }
                            placeholder="you@example.com"
                            className="w-full bg-white border border-black/[0.08] text-[#0D0D0B] font-sans text-[13px] font-light px-4 py-3 placeholder:text-[#7A7670]/40 focus:outline-none focus:border-[#0D0D0B] transition-colors duration-200"
                          />
                        </div>
                        <div>
                          <label className="block font-sans text-[12px] text-[#7A7670] tracking-[0.3em] uppercase mb-2">
                            Phone
                          </label>
                          <input
                            type="tel"
                            value={shipping.phone}
                            onChange={(e) =>
                              setShipping({
                                ...shipping,
                                phone: e.target.value,
                              })
                            }
                            placeholder="+1 (555) 000-0000"
                            className="w-full bg-white border border-black/[0.08] text-[#0D0D0B] font-sans text-[13px] font-light px-4 py-3 placeholder:text-[#7A7670]/40 focus:outline-none focus:border-[#0D0D0B] transition-colors duration-200"
                          />
                        </div>
                      </div>

                      <div className="mb-5">
                        <label className="block font-sans text-[12px] text-[#7A7670] tracking-[0.3em] uppercase mb-2">
                          Address
                        </label>
                        <input
                          type="text"
                          required
                          value={shipping.address}
                          onChange={(e) =>
                            setShipping({
                              ...shipping,
                              address: e.target.value,
                            })
                          }
                          placeholder="123 Main Street, Apt 4B"
                          className="w-full bg-white border border-black/[0.08] text-[#0D0D0B] font-sans text-[13px] font-light px-4 py-3 placeholder:text-[#7A7670]/40 focus:outline-none focus:border-[#0D0D0B] transition-colors duration-200"
                        />
                      </div>

                      <div className="grid sm:grid-cols-3 gap-5 mb-5">
                        <div>
                          <label className="block font-sans text-[12px] text-[#7A7670] tracking-[0.3em] uppercase mb-2">
                            City
                          </label>
                          <input
                            type="text"
                            required
                            value={shipping.city}
                            onChange={(e) =>
                              setShipping({ ...shipping, city: e.target.value })
                            }
                            placeholder="New York"
                            className="w-full bg-white border border-black/[0.08] text-[#0D0D0B] font-sans text-[13px] font-light px-4 py-3 placeholder:text-[#7A7670]/40 focus:outline-none focus:border-[#0D0D0B] transition-colors duration-200"
                          />
                        </div>
                        <div>
                          <label className="block font-sans text-[12px] text-[#7A7670] tracking-[0.3em] uppercase mb-2">
                            State
                          </label>
                          <input
                            type="text"
                            required
                            value={shipping.state}
                            onChange={(e) =>
                              setShipping({
                                ...shipping,
                                state: e.target.value,
                              })
                            }
                            placeholder="NY"
                            className="w-full bg-white border border-black/[0.08] text-[#0D0D0B] font-sans text-[13px] font-light px-4 py-3 placeholder:text-[#7A7670]/40 focus:outline-none focus:border-[#0D0D0B] transition-colors duration-200"
                          />
                        </div>
                        <div>
                          <label className="block font-sans text-[12px] text-[#7A7670] tracking-[0.3em] uppercase mb-2">
                            ZIP Code
                          </label>
                          <input
                            type="text"
                            required
                            value={shipping.zip}
                            onChange={(e) =>
                              setShipping({ ...shipping, zip: e.target.value })
                            }
                            placeholder="10001"
                            className="w-full bg-white border border-black/[0.08] text-[#0D0D0B] font-sans text-[13px] font-light px-4 py-3 placeholder:text-[#7A7670]/40 focus:outline-none focus:border-[#0D0D0B] transition-colors duration-200"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block font-sans text-[12px] text-[#7A7670] tracking-[0.3em] uppercase mb-2">
                          Country
                        </label>
                        <select
                          value={shipping.country}
                          onChange={(e) =>
                            setShipping({
                              ...shipping,
                              country: e.target.value,
                            })
                          }
                          className="w-full bg-white border border-black/[0.08] text-[#0D0D0B] font-sans text-[13px] font-light px-4 py-3 focus:outline-none focus:border-[#0D0D0B] transition-colors duration-200"
                        >
                          <option value="US">United States</option>
                          <option value="GB">United Kingdom</option>
                          <option value="CA">Canada</option>
                          <option value="AU">Australia</option>
                          <option value="DE">Germany</option>
                          <option value="FR">France</option>
                          <option value="PK">Pakistan</option>
                          <option value="AE">UAE</option>
                        </select>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full font-sans text-[10px] font-medium tracking-[0.2em] uppercase py-4 bg-[#0D0D0B] text-white hover:bg-[#2A2620] transition-colors duration-300"
                    >
                      Continue to Payment →
                    </button>
                  </form>
                )}

                {/* Payment */}
                {step === "payment" && (
                  <form
                    onSubmit={handlePayment}
                    className="flex flex-col gap-8"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-8">
                        <h2 className="font-display text-[clamp(1.5rem,3vw,2rem)] font-light text-[#0D0D0B] tracking-[-0.01em]">
                          Payment Details
                        </h2>
                        <button
                          type="button"
                          onClick={() => setStep("shipping")}
                          className="font-sans text-[10px] text-[#7A7670] hover:text-[#0D0D0B] tracking-[0.2em] uppercase transition-colors duration-200"
                        >
                          ← Edit Shipping
                        </button>
                      </div>

                      <div className="bg-[#FAFAF7] border border-black/[0.06] px-5 py-4 mb-8">
                        <p className="font-sans text-[13px] font-medium text-[#0D0D0B] mb-1">
                          {shipping.firstName} {shipping.lastName}
                        </p>
                        <p className="font-sans text-[13px] text-[#7A7670] font-light">
                          {shipping.address}, {shipping.city}, {shipping.state}{" "}
                          {shipping.zip}
                        </p>
                        <p className="font-sans text-[13px] text-[#7A7670] font-light">
                          {shipping.email}
                        </p>
                      </div>

                      {paymentError && (
                        <div className="mb-6 px-4 py-3 bg-red-50 border border-red-200 text-red-600 font-sans text-[13px] font-light">
                          {paymentError}
                        </div>
                      )}

                      <div className="mb-5">
                        <label className="block font-sans text-[12px] text-[#7A7670] tracking-[0.3em] uppercase mb-2">
                          Card Number
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            inputMode="numeric"
                            value={payment.cardNumber}
                            onChange={(e) =>
                              setPayment({
                                ...payment,
                                cardNumber: formatCardNumber(e.target.value),
                              })
                            }
                            placeholder="1234 5678 12012 3456"
                            maxLength={112}
                            className="w-full bg-white border border-black/[0.08] text-[#0D0D0B] font-sans text-[13px] font-light px-4 py-3 placeholder:text-[#7A7670]/40 focus:outline-none focus:border-[#0D0D0B] transition-colors duration-200 pr-20"
                          />
                          <div className="absolute right-3 top-1/2 -translate-y-1/2">
                            <CardTypeIcon type={cardType} />
                          </div>
                        </div>
                      </div>

                      <div className="mb-5">
                        <label className="block font-sans text-[12px] text-[#7A7670] tracking-[0.3em] uppercase mb-2">
                          Name on Card
                        </label>
                        <input
                          type="text"
                          value={payment.cardName}
                          onChange={(e) =>
                            setPayment({
                              ...payment,
                              cardName: e.target.value.toUpperCase(),
                            })
                          }
                          placeholder="JOHN DOE"
                          className="w-full bg-white border border-black/[0.08] text-[#0D0D0B] font-sans text-[13px] font-light px-4 py-3 placeholder:text-[#7A7670]/40 focus:outline-none focus:border-[#0D0D0B] transition-colors duration-200"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-5">
                        <div>
                          <label className="block font-sans text-[12px] text-[#7A7670] tracking-[0.3em] uppercase mb-2">
                            Expiry Date
                          </label>
                          <input
                            type="text"
                            inputMode="numeric"
                            value={payment.expiry}
                            onChange={(e) =>
                              setPayment({
                                ...payment,
                                expiry: formatExpiry(e.target.value),
                              })
                            }
                            placeholder="MM/YY"
                            maxLength={5}
                            className="w-full bg-white border border-black/[0.08] text-[#0D0D0B] font-sans text-[13px] font-light px-4 py-3 placeholder:text-[#7A7670]/40 focus:outline-none focus:border-[#0D0D0B] transition-colors duration-200"
                          />
                        </div>
                        <div>
                          <label className="block font-sans text-[12px] text-[#7A7670] tracking-[0.3em] uppercase mb-2">
                            CVV
                          </label>
                          <input
                            type="password"
                            inputMode="numeric"
                            value={payment.cvv}
                            onChange={(e) =>
                              setPayment({
                                ...payment,
                                cvv: formatCVV(e.target.value),
                              })
                            }
                            placeholder="•••"
                            maxLength={4}
                            className="w-full bg-white border border-black/[0.08] text-[#0D0D0B] font-sans text-[13px] font-light px-4 py-3 placeholder:text-[#7A7670]/40 focus:outline-none focus:border-[#0D0D0B] transition-colors duration-200"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-6 py-5 border-t border-b border-black/[0.08]">
                      {[
                        {
                          icon: (
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.5"
                            >
                              <rect
                                x="3"
                                y="11"
                                width="18"
                                height="11"
                                rx="2"
                                ry="2"
                              />
                              <path d="M7 11V7a5 5 0 0110 0v4" />
                            </svg>
                          ),
                          label: "SSL Encrypted",
                        },
                        {
                          icon: (
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.5"
                            >
                              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                            </svg>
                          ),
                          label: "Secure Payment",
                        },
                        {
                          icon: (
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.5"
                            >
                              <polyline points="1 4 1 10 7 10" />
                              <path d="M3.51 15a12 12 0 1 0 2.13-12.36L1 10" />
                            </svg>
                          ),
                          label: "30-Day Returns",
                        },
                      ].map((t) => (
                        <div key={t.label} className="flex items-center gap-2">
                          <span className="text-[#12A7428]" aria-hidden="true">
                            {t.icon}
                          </span>
                          <span className="font-sans text-[12px] text-[#7A7670] tracking-[0.22em] uppercase font-medium">
                            {t.label}
                          </span>
                        </div>
                      ))}
                    </div>

                    <button
                      type="submit"
                      className="w-full font-sans text-[10px] font-medium tracking-[0.2em] uppercase py-4 bg-[#0D0D0B] text-white hover:bg-[#2A2620] transition-colors duration-300"
                    >
                      Pay {fmt(grandTotal)}
                    </button>
                  </form>
                )}
              </div>

              {/* ── Right: Order summary ── */}
              <div className="lg:col-span-1">
                <div className="bg-[#FAFAF7] border border-black/[0.06] p-8 sticky top-28">
                  <h2 className="font-display text-[20px] font-light text-[#0D0D0B] mb-8 tracking-[-0.01em]">
                    Order Summary
                    <span className="font-sans text-[13px] text-[#7A7670] font-light ml-2">
                      ({totalItems} items)
                    </span>
                  </h2>

                  <div className="flex flex-col gap-5 mb-8 max-h-64 overflow-y-auto">
                    {items.map((item) => (
                      <div key={item._id} className="flex gap-4">
                        <div className="relative w-16 h-16 shrink-0 bg-[#F5F3EE] overflow-hidden">
                          <Image
                            src={item.imageUrl}
                            alt={item.name}
                            fill
                            className="object-cover"
                            sizes="64px"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-sans text-[12px] text-[#9A7428] tracking-[0.3em] uppercase mb-0.5">
                            {item.collection}
                          </p>
                          <p className="font-sans text-[13px] md:text-[15px] text-[#0D0D0B] font-medium truncate">
                            {item.name}
                          </p>
                          <div className="flex items-center justify-between mt-1">
                            <p className="font-sans text-[13px] text-[#7A7670] font-light">
                              {new Intl.NumberFormat("en-US", {
                                style: "currency",
                                currency: "USD",
                                maximumFractionDigits: 0,
                              }).format(item.price * item.quantity)}
                            </p>
                            <span className="font-sans text-[10px] text-[#7A7670] font-light text-[13px]">
                              Qty:{" "}
                              <span className="text-[#0D0D0B] font-medium">
                                {item.quantity}
                              </span>
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-black/[0.08] pt-5 flex flex-col gap-4">
                    <div className="flex justify-between font-sans text-[13px] font-light text-[#7A7670]">
                      <span>Subtotal</span>
                      <span className="text-[#0D0D0B] font-medium">
                        {fmt(totalPrice)}
                      </span>
                    </div>
                    <div className="flex justify-between font-sans text-[13px] font-light text-[#7A7670]">
                      <span>Shipping</span>
                      <span
                        className={
                          shippingCost === 0
                            ? "text-[#12A7428] font-medium"
                            : "text-[#0D0D0B] font-medium"
                        }
                      >
                        {shippingCost === 0 ? "Free" : fmt(shippingCost)}
                      </span>
                    </div>
                    <div className="flex justify-between font-sans text-[13px] font-light text-[#7A7670]">
                      <span>Tax (8%)</span>
                      <span className="text-[#0D0D0B] font-medium">
                        {fmt(tax)}
                      </span>
                    </div>
                    <div className="h-px bg-black/[0.08] mt-1" />
                    <div className="flex justify-between items-center pt-1">
                      <span className="font-sans text-[13px] font-medium text-[#0D0D0B]">
                        Total
                      </span>
                      <span className="font-display text-[22px] font-light text-[#0D0D0B]">
                        {fmt(grandTotal)}
                      </span>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-black/[0.08]">
                    <p className="font-sans text-[12px] text-[#7A7670] tracking-[0.3em] uppercase">
                      Order ID
                    </p>
                    <p className="font-sans text-[13px] text-[#0D0D0B] font-mono mt-1.5">
                      {orderId}
                    </p>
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
