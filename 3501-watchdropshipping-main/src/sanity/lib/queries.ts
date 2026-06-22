import { client, writeClient } from "./client";
import type {
  SanityProduct,
  SanityUser,
  SanityOrder,
  OrderItem,
  ShippingInfo,
  PaymentInfo,
} from "./client";

// ─── Product queries ──────────────────────────────────────────────────────────
export const FEATURED_PRODUCTS_QUERY = `
  *[_type == "product" && featured == true && stock == true] | order(_createdAt desc) [0...6] {
    _id,
    name,
    "slug": slug.current,
    price,
    image { asset, alt },
    badge,
    collection,
    featured,
    stock,
    description,
    specs
  }
`;

export const PRODUCT_BY_SLUG_QUERY = `
  *[_type == "product" && slug.current == $slug][0] {
    _id,
    name,
    "slug": slug.current,
    price,
    image { asset, alt },
    badge,
    collection,
    featured,
    stock,
    description,
    specs
  }
`;

export const ALL_PRODUCT_SLUGS_QUERY = `
  *[_type == "product"] { "slug": slug.current }
`;

export async function getFeaturedProducts(): Promise<{
  products: SanityProduct[];
  isFallback: boolean;
}> {
  try {
    const { FALLBACK_PRODUCTS } = await import("./client");
    const data = await client.fetch<SanityProduct[]>(FEATURED_PRODUCTS_QUERY);
    if (data && data.length > 0) return { products: data, isFallback: false };
    return { products: FALLBACK_PRODUCTS, isFallback: true };
  } catch {
    const { FALLBACK_PRODUCTS } = await import("./client");
    return { products: FALLBACK_PRODUCTS, isFallback: true };
  }
}

export async function getProductBySlug(
  slug: string,
): Promise<SanityProduct | null> {
  return client.fetch(PRODUCT_BY_SLUG_QUERY, { slug });
}

export async function getAllProductSlugs(): Promise<{ slug: string }[]> {
  return client.fetch(ALL_PRODUCT_SLUGS_QUERY);
}

// ─── User queries ─────────────────────────────────────────────────────────────
const USER_BY_EMAIL_QUERY = `
  *[_type == "user" && email == $email][0] {
    _id,
    name,
    email,
    password,
    image,
    provider,
    providerId,
    emailVerified,
    role
  }
`;

const USER_BY_PROVIDER_QUERY = `
  *[_type == "user" && provider == $provider && providerId == $providerId][0] {
    _id,
    name,
    email,
    image,
    provider,
    providerId,
    role
  }
`;

export async function getUserByEmail(
  email: string,
): Promise<SanityUser | null> {
  return client.fetch(USER_BY_EMAIL_QUERY, { email });
}

export async function getUserByProvider(
  provider: string,
  providerId: string,
): Promise<SanityUser | null> {
  return client.fetch(USER_BY_PROVIDER_QUERY, { provider, providerId });
}

export async function createUser(data: {
  name: string;
  email: string;
  password?: string;
  image?: string;
  provider: "credentials" | "google";
  providerId?: string;
  emailVerified?: boolean;
}): Promise<SanityUser> {
  return writeClient.create({
    _type: "user",
    name: data.name,
    email: data.email,
    ...(data.password ? { password: data.password } : {}),
    ...(data.image ? { image: data.image } : {}),
    provider: data.provider,
    ...(data.providerId ? { providerId: data.providerId } : {}),
    emailVerified: data.emailVerified ?? false,
    role: "customer",
    createdAt: new Date().toISOString(),
  });
}

// ─── Order queries ────────────────────────────────────────────────────────────
const ORDERS_BY_USER_QUERY = `
  *[_type == "order" && user._ref == $userId] | order(placedAt desc) {
    _id,
    orderId,
    status,
    items,
    shipping,
    payment,
    subtotal,
    shippingCost,
    tax,
    total,
    placedAt
  }
`;

const ORDER_BY_ID_QUERY = `
  *[_type == "order" && orderId == $orderId][0] {
    _id,
    orderId,
    status,
    items,
    shipping,
    payment,
    subtotal,
    shippingCost,
    tax,
    total,
    placedAt
  }
`;

export async function getOrdersByUser(userId: string): Promise<SanityOrder[]> {
  return client.fetch(ORDERS_BY_USER_QUERY, { userId });
}

export async function getOrderById(
  orderId: string,
): Promise<SanityOrder | null> {
  return client.fetch(ORDER_BY_ID_QUERY, { orderId });
}

export async function createOrder(data: {
  orderId: string;
  userId?: string;
  guestEmail?: string;
  items: OrderItem[];
  shipping: ShippingInfo;
  payment: PaymentInfo;
  subtotal: number;
  shippingCost: number;
  tax: number;
  total: number;
}): Promise<SanityOrder> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const doc: any = {
    _type: "order" as const,
    orderId: data.orderId,
    status: "confirmed" as const,
    items: data.items,
    shipping: data.shipping,
    payment: data.payment,
    subtotal: data.subtotal,
    shippingCost: data.shippingCost,
    tax: data.tax,
    total: data.total,
    placedAt: new Date().toISOString(),
    ...(data.userId
      ? { user: { _type: "reference" as const, _ref: data.userId } }
      : data.guestEmail
        ? { guestEmail: data.guestEmail }
        : {}),
  };

  return writeClient.create(doc) as Promise<SanityOrder>;
}

// ─── Re-export types so other files import from one place ─────────────────────
export type {
  SanityProduct,
  SanityUser,
  SanityOrder,
  OrderItem,
  ShippingInfo,
  PaymentInfo,
};