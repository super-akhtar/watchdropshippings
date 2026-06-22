"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, A11y } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import {
  urlFor,
  FALLBACK_IMAGE_URLS,
  type SanityProduct,
} from "@/sanity/lib/client";
import { useGsapReveal } from "@/hooks/useGsapReveal";
import { useCart } from "@/app/context/CartContext";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "swiper/css";
import "swiper/css/pagination";

gsap.registerPlugin(ScrollTrigger);

type SliderProduct = SanityProduct & { description?: string };

const SLIDER_FALLBACK: SliderProduct[] = [
  {
    _id: "fallback-1",
    name: "Chrono Prestige I",
    slug: "chrono-prestige-i",
    price: 349,
    image: { asset: { _ref: "" }, alt: "Chrono Prestige I — luxury timepiece from Tempus" },
    badge: "New Arrival",
    collection: "Prestige",
    featured: true,
    stock: true,
    description: "Swiss automatic movement, sapphire crystal glass, 42mm stainless steel case with exhibition caseback.",
  },
  {
    _id: "fallback-2",
    name: "Classic Noir II",
    slug: "classic-noir-ii",
    price: 229,
    image: { asset: { _ref: "" }, alt: "Classic Noir II — precision watch from Tempus" },
    badge: "Best Seller",
    collection: "Classic",
    featured: true,
    stock: true,
    description: "Minimalist dial with Japanese quartz movement. Genuine leather strap. Water resistant to 50m.",
  },
  {
    _id: "fallback-3",
    name: "Sport Altitude III",
    slug: "sport-altitude-iii",
    price: 189,
    image: { asset: { _ref: "" }, alt: "Sport Altitude III — sport watch from Tempus" },
    collection: "Sport",
    featured: true,
    stock: true,
    description: "Built for the trail. Chronograph function, tachymeter bezel, silicone strap. 100m water resistance.",
  },
  {
    _id: "fallback-4",
    name: "Prestige Lunar IV",
    slug: "prestige-lunar-iv",
    price: 599,
    image: { asset: { _ref: "" }, alt: "Prestige Lunar IV — limited edition timepiece from Tempus" },
    badge: "Limited",
    collection: "Prestige",
    featured: true,
    stock: true,
    description: "Moon phase complication. 18K gold-plated hands, alligator-grain leather strap. Only 500 units.",
  },
  {
    _id: "fallback-5",
    name: "Classic Heritage V",
    slug: "classic-heritage-v",
    price: 279,
    image: { asset: { _ref: "" }, alt: "Classic Heritage V — elegant dress watch from Tempus" },
    collection: "Classic",
    featured: true,
    stock: true,
    description: "Dress watch refined over decades. Domed crystal, sunburst dial, slim 38mm profile.",
  },
  {
    _id: "fallback-6",
    name: "Sport Titan VI",
    slug: "sport-titan-vi",
    price: 219,
    image: { asset: { _ref: "" }, alt: "Sport Titan VI — durable sport watch from Tempus" },
    badge: "New Arrival",
    collection: "Sport",
    featured: true,
    stock: true,
    description: "Titanium case, anti-scratch coating, dual time zone. Designed for the modern adventurer.",
  },
];

function getImageUrl(product: SliderProduct): string {
  if (FALLBACK_IMAGE_URLS[product._id]) return FALLBACK_IMAGE_URLS[product._id];
  return urlFor(product.image).width(800).height(1000).fit("crop").url();
}

function SlideCard({ product }: { product: SliderProduct }) {
  const { addItem, items } = useCart();
  const inCart = items.some((i) => i._id === product._id);

  const imageUrl = getImageUrl(product);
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
    <article className="group relative flex flex-col bg-white h-full">
      {/* ── Image ── */}
      <Link
        href={`/products/${product.slug}`}
        aria-label={`View ${product.name}`}
        className="block relative overflow-hidden bg-[#F5F3EE]"
      >
        <div className="relative w-full aspect-[4/5] overflow-hidden">
          <Image
            src={imageUrl}
            alt={product.image.alt ?? product.name}
            fill
            className="object-cover object-center transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          {/* subtle dark veil on hover */}
          <div className="absolute inset-0 bg-[#0D0D0B]/0 group-hover:bg-[#0D0D0B]/10 transition-colors duration-500" />
        </div>

        {/* Badge */}
        {product.badge && (
          <span className="absolute top-5 left-5 bg-[#0D0D0B] text-white text-[9px] font-medium tracking-[0.22em] uppercase px-3 py-1.5 z-10">
            {product.badge}
          </span>
        )}

        {/* Collection tag */}
        {product.collection && (
          <span className="absolute top-5 right-5 bg-white/90 backdrop-blur text-[#7A7670] text-[9px] tracking-[0.22em] uppercase px-3 py-1.5 border border-black/[0.08] z-10">
            {product.collection}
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
      <div className="pt-6 pb-2 flex flex-col gap-2 flex-1 px-3">
        <Link href={`/products/${product.slug}`} className="group/title inline-block">
          <h3 className="font-display text-[20px] font-light text-[#0D0D0B] leading-snug tracking-[-0.01em] group-hover/title:text-[#9A7428] transition-colors duration-300">
            {product.name}
          </h3>
        </Link>

        {product.description && (
          <p className="font-sans text-[13px] font-light text-[#7A7670] leading-[1.6] mt-1 line-clamp-2">
            {product.description}
          </p>
        )}

        <p className="font-sans text-[13px] text-[#7A7670] font-light mt-2">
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

type Props = { products?: SliderProduct[]; isFallback?: boolean };

export default function ProductSlider({
  products = SLIDER_FALLBACK,
  isFallback = true,
}: Props) {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const swiperRef = useRef<SwiperType | null>(null);
  const [swiperReady, setSwiperReady] = useState(false);

  const headingRef = useGsapReveal({ preset: "fadeUp" });
  const navBtnsRef = useGsapReveal({ preset: "fadeIn", delay: 0.3 });
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setSwiperReady(true);
  }, []);

  useEffect(() => {
    if (!swiperReady || !sectionRef.current) return;
    const swiperEl = sectionRef.current.querySelector(".swiper");
    if (!swiperEl) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        swiperEl,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: swiperEl,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        }
      );
    });
    return () => ctx.revert();
  }, [swiperReady]);

  return (
    <section
      ref={sectionRef}
      className="bg-white md:py-28 py-20 overflow-hidden"
      aria-labelledby="slider-heading"
    >
      <div className="max-w-[1500px] mx-auto px-4 md:px-8">
        {/* ── Section header ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div ref={headingRef} className="opacity-0 max-w-xl">
            {/* eyebrow */}
            <div className="flex items-center gap-3 mb-6">
              <span className="block w-6 h-px bg-[#9A7428]" />
              <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-[#9A7428]">
                Handpicked For You
              </span>
            </div>

            <h2
              id="slider-heading"
              className="font-display font-light leading-[1.05] tracking-[-0.01em] text-[#0D0D0B]"
              style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
            >
              The <span className="italic text-[#9A7428] heading">Collection</span>
            </h2>

            <p className="font-sans text-[14px] md:text-[16px] font-light text-[#7A7670] leading-[1.7] mt-6 max-w-[500px]">
              Discover our curated selection of exceptional timepieces — each one
              chosen for its craftsmanship, heritage, and timeless design.
            </p>
          </div>

          {/* ── Nav buttons ── */}
          <div
            ref={navBtnsRef}
            className="opacity-0 flex items-center gap-3 shrink-0 self-start md:self-end"
          >
            <button
              ref={prevRef}
              aria-label="Previous slide"
              className="w-12 h-12 border border-black/[0.12] text-[#0D0D0B] flex items-center justify-center hover:bg-[#0D0D0B] hover:text-white hover:border-[#0D0D0B] transition-all duration-300"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              ref={nextRef}
              aria-label="Next slide"
              className="w-12 h-12 border border-black/[0.12] text-[#0D0D0B] flex items-center justify-center hover:bg-[#0D0D0B] hover:text-white hover:border-[#0D0D0B] transition-all duration-300"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>

        {/* ── Slider ── */}
        {swiperReady && (
          <Swiper
            modules={[Navigation, Pagination, Autoplay, A11y]}
            spaceBetween={24}
            slidesPerView={1}
            loop={true}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
            pagination={{
              clickable: true,
              el: ".swiper-pagination-custom",
              bulletClass: "swiper-bullet-custom",
              bulletActiveClass: "swiper-bullet-active",
            }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              // @ts-expect-error swiper nav param typing
              swiper.params.navigation.prevEl = prevRef.current;
              // @ts-expect-error
              swiper.params.navigation.nextEl = nextRef.current;
              swiper.navigation.init();
              swiper.navigation.update();
            }}
            a11y={{
              prevSlideMessage: "Previous slide",
              nextSlideMessage: "Next slide",
            }}
            style={{ opacity: 0 }}
            className="overflow-visible"
          >
            {products.map((product) => (
              <SwiperSlide key={product._id} className="h-auto self-stretch pb-2">
                <SlideCard product={product} />
              </SwiperSlide>
            ))}
          </Swiper>
        )}

        {/* ── Pagination ── */}
        <div className="swiper-pagination-custom flex justify-center gap-2 mt-14" />
      </div>

      <style>{`
        .swiper-bullet-custom {
          display: inline-block;
          width: 32px;
          height: 1px;
          background: #0D0D0B;
          opacity: 0.15;
          cursor: pointer;
          transition: opacity 0.3s, width 0.3s;
        }
        .swiper-bullet-active {
          opacity: 1;
          width: 48px;
        }
      `}</style>
    </section>
  );
}