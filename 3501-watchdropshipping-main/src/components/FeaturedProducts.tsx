"use client";

import Image from "next/image";
import Link from "next/link";
import {
  urlFor,
  FALLBACK_IMAGE_URLS,
  type SanityProduct,
} from "@/sanity/lib/client";
import { useGsapReveal } from "@/hooks/useGsapReveal";
import { useCart } from "@/app/context/CartContext";

type Props = { products: SanityProduct[]; isFallback: boolean };

function getImageUrl(product: SanityProduct): string {
  if (FALLBACK_IMAGE_URLS[product._id]) return FALLBACK_IMAGE_URLS[product._id];
  return urlFor(product.image).width(800).height(900).fit("crop").url();
}

function ProductCard({ product }: { product: SanityProduct }) {
  const { addItem, items } = useCart();
  const inCart = items.some((i) => i._id === product._id);

  const imageUrl = getImageUrl(product);
  const imageAlt =
    product.image.alt ?? `${product.name} — luxury timepiece from Tempus`;
  const formattedPrice = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(product.price);

  function handleAddToCart() {
    if (!product.stock) return;
    addItem({
      _id: product._id,
      name: product.name,
      price: product.price,
      slug: product.slug,
      imageUrl,
      collection: product.collection,
    });
  }

  return (
    <article className="group relative flex flex-col bg-white">
      {/* ── Image ── */}
      <Link
        href={`/products/${product.slug}`}
        aria-label={`View ${product.name}`}
        className="block relative overflow-hidden bg-[#F5F3EE]"
      >
        <div className="relative w-full aspect-[4/5] overflow-hidden">
          <Image
            src={imageUrl}
            alt={imageAlt}
            fill
            className="object-cover object-center transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          {/* subtle dark veil on hover */}
          <div className="absolute inset-0 bg-[#0D0D0B]/0 group-hover:bg-[#0D0D0B]/10 transition-colors duration-500" />
        </div>

        {/* Badge */}
        {product.badge && (
          <span className="absolute top-5 left-5 bg-[#0D0D0B] text-white text-[9px] font-medium tracking-[0.22em] uppercase px-3 py-1.5">
            {product.badge}
          </span>
        )}

        {/* Out of stock */}
        {!product.stock && (
          <span className="absolute top-5 right-5 bg-white/90 backdrop-blur text-[#7A7670] text-[9px] tracking-[0.22em] uppercase px-3 py-1.5 border border-black/[0.08]">
            Sold Out
          </span>
        )}

        {/* Quick view label — appears on hover */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
          <div className="bg-[#0D0D0B] text-white text-center py-3.5 text-[10px] font-medium tracking-[0.22em] uppercase">
            View Details
          </div>
        </div>
      </Link>

      {/* ── Info ── */}
      <div className="pt-6 pb-2 flex flex-col gap-2 px-3">
        {product.collection && (
          <p className="font-sans text-[9px] tracking-[0.3em] uppercase text-[#9A7428]">
            {product.collection} Collection
          </p>
        )}
        <Link href={`/products/${product.slug}`} className="group/title inline-block">
          <h3 className="font-display text-[20px] font-light text-[#0D0D0B] leading-snug tracking-[-0.01em] group-hover/title:text-[#9A7428] transition-colors duration-300">
            {product.name}
          </h3>
        </Link>
        <p className="font-sans text-[13px] text-[#7A7670] font-light mt-1">
          {formattedPrice}
        </p>
      </div>

      {/* ── Add to cart ── */}
      <div className="mt-3 pb-6">
        <button
          onClick={handleAddToCart}
          disabled={!product.stock}
          className={`w-full font-sans text-[10px] font-medium tracking-[0.2em] uppercase py-3.5 border transition-all duration-300 disabled:opacity-35 disabled:cursor-not-allowed ${
            inCart
              ? "bg-[#0D0D0B] border-[#0D0D0B] text-white"
              : "bg-transparent border-black/[0.12] text-[#0D0D0B] hover:bg-[#0D0D0B] hover:border-[#0D0D0B] hover:text-white"
          }`}
          aria-label={`Add ${product.name} to cart`}
        >
          {!product.stock ? "Unavailable" : inCart ? "✓ In Cart" : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}

export default function FeaturedProducts({ products, isFallback }: Props) {
  const headingRef = useGsapReveal<HTMLDivElement>({ preset: "fadeUp" });
  const gridRef = useGsapReveal<HTMLUListElement>({
    preset: "stagger",
    staggerSelector: "li",
    staggerAmount: 0.12,
    delay: 0.1,
  });

  return (
    <section
      id="collection"
      className="bg-[#FAFAF7] md:py-28 py-20"
      aria-labelledby="featured-heading"
    >
      <div className="max-w-[1500px] mx-auto px-4 md:px-8">
        {/* ── Section header ── */}
        <div
          ref={headingRef}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 opacity-0"
        >
          <div className="max-w-xl">
            {/* eyebrow */}
            <div className="flex items-center gap-3 mb-6">
              <span className="block w-6 h-px bg-[#9A7428]" />
              <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-[#9A7428]">
                Our Collection
              </span>
            </div>

            <h2
              id="featured-heading"
              className="font-display font-light leading-[1.05] tracking-[-0.01em] text-[#0D0D0B]"
              style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
            >
              Featured{" "}
              <span className="italic text-[#9A7428] heading">Timepieces</span>
            </h2>

            <p className="font-sans text-[14px] md:text-[16px] font-light text-[#7A7670] leading-[1.7] mt-6 max-w-[480px]">
              A curated selection of our most distinguished watches — each one
              crafted for those who measure time with intention.
            </p>
          </div>

          {/* <Link
            href="/#collection"
            className="shrink-0 font-sans text-[10px] font-medium tracking-[0.2em] uppercase px-7 py-3.5 border border-[#0D0D0B]/25 text-[#0D0D0B] hover:bg-[#0D0D0B] hover:text-white hover:border-[#0D0D0B] transition-all duration-300 self-start md:self-end"
          >
            View All →
          </Link> */}
        </div>

        {/* ── Fallback notice ── */}
        {isFallback && (
          <div className="mb-12 border-l-2 border-[#9A7428] bg-white px-5 py-4 flex items-start gap-3">
            <p className="font-sans text-[12px] text-[#7A7670] leading-relaxed">
              <span className="text-[#0D0D0B] font-medium">Sample products shown.</span>{" "}
              Add your first product in{" "}
              <a
                href="https://sanity.io/manage"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9A7428] underline underline-offset-2 hover:text-[#0D0D0B] transition-colors duration-200"
              >
                Sanity Studio
              </a>{" "}
              and mark it as <span className="text-[#0D0D0B] font-medium">Featured</span>.
            </p>
          </div>
        )}

        {/* ── Grid ── */}
        <ul
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-14 list-none"
          aria-label="Featured watch products"
        >
          {products.map((product) => (
            <li key={product._id} className="opacity-0">
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}