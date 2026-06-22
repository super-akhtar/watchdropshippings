import { createClient } from "next-sanity";
import { createImageUrlBuilder } from "@sanity/image-url";
import { apiVersion, dataset, projectId } from "../env";

// ─── Read client ──────────────────────────────────────────────────────────────
export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false, 
  stega: false,  
});

// ─── Write client ─────────────────────────────────────────────────────────────
export const writeClient = createClient({
  projectId,
  dataset,
  apiVersion,
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
  stega: false,
});

// ─── Image URL builder ────────────────────────────────────────────────────────
const builder = createImageUrlBuilder(client);

export function urlFor(source: Parameters<typeof builder.image>[0]) {
  return builder.image(source);
}

// ─── Types ────────────────────────────────────────────────────────────────────
export type SanityImage = {
  asset: { _ref: string };
  alt?: string;
};

export type ProductSpec = {
  label: string;
  value: string;
};

export type SanityProduct = {
  _id: string;
  name: string;
  slug: string;
  price: number;
  image: SanityImage;
  badge?: string;
  collection: string;
  featured: boolean;
  description?: string;
  stock: boolean;
  specs?: ProductSpec[]; // Added specs
};

export type SanityUser = {
  _id: string;
  name: string;
  email: string;
  password?: string;
  image?: string;
  provider: "credentials" | "google";
  providerId?: string;
  emailVerified: boolean;
  role: "customer" | "admin";
};

export type OrderItem = {
  productId: string;
  name: string;
  slug: string;
  price: number;
  quantity: number;
  collection: string;
  imageUrl: string;
};

export type ShippingInfo = {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
};

export type PaymentInfo = {
  method: string;
  last4: string;
  cardType: string;
  status: string;
};

export type SanityOrder = {
  _id: string;
  orderId: string;
  status: "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled" | "refunded";
  items: OrderItem[];
  shipping: ShippingInfo;
  payment: PaymentInfo;
  subtotal: number;
  shippingCost: number;
  tax: number;
  total: number;
  placedAt: string;
};

export const FALLBACK_PRODUCTS: SanityProduct[] = [
  { _id: "fallback-1", name: "Chrono Prestige I", slug: "chrono-prestige-i", price: 349, image: { asset: { _ref: "" }, alt: "Chrono Prestige I" }, badge: "New Arrival", collection: "Prestige", featured: true, stock: true, specs: [] },
  { _id: "fallback-2", name: "Classic Noir II", slug: "classic-noir-ii", price: 229, image: { asset: { _ref: "" }, alt: "Classic Noir II" }, badge: "Best Seller", collection: "Classic", featured: true, stock: true, specs: [] },
  { _id: "fallback-3", name: "Sport Altitude III", slug: "sport-altitude-iii", price: 189, image: { asset: { _ref: "" }, alt: "Sport Altitude III" }, collection: "Sport", featured: true, stock: true, specs: [] },
  { _id: "fallback-4", name: "Prestige Lunar IV", slug: "prestige-lunar-iv", price: 599, image: { asset: { _ref: "" }, alt: "Prestige Lunar IV" }, badge: "Limited", collection: "Prestige", featured: true, stock: true, specs: [] },
  { _id: "fallback-5", name: "Classic Heritage V", slug: "classic-heritage-v", price: 279, image: { asset: { _ref: "" }, alt: "Classic Heritage V" }, collection: "Classic", featured: true, stock: true, specs: [] },
  { _id: "fallback-6", name: "Sport Titan VI", slug: "sport-titan-vi", price: 219, image: { asset: { _ref: "" }, alt: "Sport Titan VI" }, badge: "New Arrival", collection: "Sport", featured: true, stock: true, specs: [] },
];

export const FALLBACK_IMAGE_URLS: Record<string, string> = {
  "fallback-1": "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=600&q=80",
  "fallback-2": "https://images.unsplash.com/photo-1548169874-53e85f753f1e?w=600&q=80",
  "fallback-3": "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=600&q=80",
  "fallback-4": "https://images.unsplash.com/photo-1594534475808-b18fc33b045e?w=600&q=80",
  "fallback-5": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
  "fallback-6": "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&q=80",
};