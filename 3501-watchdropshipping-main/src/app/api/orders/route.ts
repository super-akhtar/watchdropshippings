import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/sanity/lib/auth";
import { createOrder, getOrdersByUser } from "@/sanity/lib/queries";

// ─── POST — create order ──────────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    const body = await req.json();

    const {
      orderId,
      items,
      shipping,
      payment,
      subtotal,
      shippingCost,
      tax,
      total,
    } = body;

    if (!orderId || !items?.length || !shipping || !payment) {
      return NextResponse.json(
        { error: "Missing required order fields." },
        { status: 400 }
      );
    }

    const order = await createOrder({
      orderId,
      userId: session?.user?.id ?? undefined,
      guestEmail: !session ? shipping.email : undefined,
      items,
      shipping,
      payment,
      subtotal,
      shippingCost,
      tax,
      total,
    });

    return NextResponse.json({ success: true, order }, { status: 201 });
  } catch (error) {
    console.error("Order creation error:", error);
    return NextResponse.json(
      { error: "Failed to create order." },
      { status: 500 }
    );
  }
}

// ─── GET — fetch user's orders ────────────────────────────────────────────────
export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const orders = await getOrdersByUser(session.user.id);
    return NextResponse.json({ orders });
  } catch (error) {
    console.error("Fetch orders error:", error);
    return NextResponse.json(
      { error: "Failed to fetch orders." },
      { status: 500 }
    );
  }
}