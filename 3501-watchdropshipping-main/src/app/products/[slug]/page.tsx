import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AddToCartButton from "@/components/AddToCartButton";
import { getProductBySlug, getAllProductSlugs } from "@/sanity/lib/queries";
import { urlFor, FALLBACK_IMAGE_URLS } from "@/sanity/lib/client";

export async function generateStaticParams() {
  const slugs = await getAllProductSlugs();
  return slugs.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product Not Found | Tempus" };
  return {
    title: `${product.name} | Tempus Watches`,
    description:
      product.description ??
      `Buy ${product.name} — ${product.collection} Series by Tempus Watches.`,
    openGraph: {
      title: product.name,
      description: product.description ?? "",
      images: [{ url: urlFor(product.image).width(1200).height(630).url() }],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const imageUrl =
    FALLBACK_IMAGE_URLS[product._id] ??
    urlFor(product.image).width(900).height(1100).fit("crop").url();
  const imageAlt =
    product.image.alt ?? `${product.name} — Tempus Watches`;
  const formattedPrice = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(product.price);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white pt-20">
        {/* ── Breadcrumb ── */}
        <div className="border-b border-black/[0.06] bg-white">
          <div className="max-w-[1500px] mx-auto px-4 md:px-8 py-4">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2"
            >
              <Link
                href="/"
                className="font-sans text-[10px] tracking-[0.14em] uppercase text-[#7A7670] hover:text-[#0D0D0B] transition-colors duration-200"
              >
                Home
              </Link>
              <span className="text-[#7A7670]/40">/</span>
              <Link
                href="/#collection"
                className="font-sans text-[10px] tracking-[0.14em] uppercase text-[#7A7670] hover:text-[#0D0D0B] transition-colors duration-200"
              >
                Collection
              </Link>
              <span className="text-[#7A7670]/40">/</span>
              <span className="font-sans text-[10px] tracking-[0.14em] uppercase text-[#0D0D0B] font-medium">
                {product.name}
              </span>
            </nav>
          </div>
        </div>

        <div className="max-w-[1500px] mx-auto px-4 md:px-8 py-16 md:py-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* ── Image ── */}
            <div className="relative">
              <div className="relative w-full aspect-[4/4] bg-[#F5F3EE] overflow-hidden">
                <Image
                  src={imageUrl}
                  alt={imageAlt}
                  fill
                  className="object-cover object-center"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />

                {/* Badge */}
                {product.badge && (
                  <span className="absolute top-5 left-5 bg-[#0D0D0B] text-white text-[9px] font-medium tracking-[0.22em] uppercase px-3 py-1.5">
                    {product.badge}
                  </span>
                )}
              </div>
            </div>

            {/* ── Details ── */}
            <div className="lg:sticky lg:top-28">
              {/* Collection + Stock */}
              <div className="flex items-center justify-between mb-5">
                <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#9A7428]">
                  {product.collection} Collection
                </span>
                <span
                  className={`font-sans text-[9px] tracking-[0.22em] uppercase px-3 py-1.5 border ${
                    product.stock
                      ? "border-black/[0.08] text-[#7A7670]"
                      : "border-black/[0.08] text-[#7A7670]"
                  }`}
                >
                  {product.stock ? "In Stock" : "Sold Out"}
                </span>
              </div>

              {/* Title */}
              <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-light text-[#0D0D0B] leading-[1.05] tracking-[-0.01em] mb-4">
                {product.name}
              </h1>

              {/* Price */}
              <p className="font-sans text-[18px] text-[#7A7670] font-light mb-8">
                {formattedPrice}
              </p>

              {/* Divider */}
              <div className="w-full h-px bg-black/[0.08] mb-8" />

              {/* Description */}
              {product.description && (
                <p className="font-sans text-[14px] text-[#7A7670] font-light leading-[1.7] mb-10">
                  {product.description}
                </p>
              )}

              {/* ── DYNAMIC SPECS ── */}
              {product.specs && product.specs.length > 0 && (
                <div className="grid grid-cols-2 gap-x-6 gap-y-5 mb-10">
                  {product.specs.map((spec) => (
                    <div key={spec.label}>
                      <p className="font-sans text-[11px] text-[#7A7670] tracking-[0.25em] uppercase mb-1.5 heading">
                        {spec.label}
                      </p>
                      <p className="font-sans text-[14px] text-[#0D0D0B] font-light">
                        {spec.value}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Add to Cart */}
              <AddToCartButton
                product={{
                  _id: product._id,
                  name: product.name,
                  price: product.price,
                  slug: product.slug,
                  imageUrl,
                  collection: product.collection,
                  stock: product.stock,
                }}
              />

              {/* Continue Shopping */}
              <Link
                href="/#collection"
                className="mt-4 w-full py-4 border border-black/[0.12] text-[#0D0D0B] font-sans text-[10px] font-medium tracking-[0.2em] uppercase flex items-center justify-center hover:bg-[#0D0D0B] hover:border-[#0D0D0B] hover:text-white transition-all duration-300"
              >
                ← Continue Shopping
              </Link>

              {/* Trust bar */}
              <div className="mt-12 pt-10 border-t border-black/[0.08] grid grid-cols-3 gap-4">
                {[
                  {
                    icon: (
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      >
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      </svg>
                    ),
                    label: "2-Year Warranty",
                  },
                  {
                    icon: (
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      >
                        <polyline points="1 4 1 10 7 10" />
                        <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
                      </svg>
                    ),
                    label: "30-Day Returns",
                  },
                  {
                    icon: (
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <line x1="2" y1="12" x2="22" y2="12" />
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                      </svg>
                    ),
                    label: "Free Shipping",
                  },
                ].map((t) => (
                  <div
                    key={t.label}
                    className="flex flex-col items-center text-center gap-3"
                  >
                    <span className="text-[#9A7428]">{t.icon}</span>
                    <span className="font-sans text-[9px] text-[#7A7670] tracking-[0.22em] uppercase font-medium">
                      {t.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}