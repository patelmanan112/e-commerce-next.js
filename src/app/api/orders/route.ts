import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { connectDB } from "@/lib/mongodb";
import { Order } from "@/models/Order";

const createOrderSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        name: z.string().min(1),
        price: z.number().positive(),
        quantity: z.number().int().min(1),
      })
    )
    .min(1),
});

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 });
    }

    await connectDB();
    const filter =
      session.user.role === "ADMIN" ? {} : { userId: session.user.id };
    const orders = await Order.find(filter).sort({ createdAt: -1 }).lean();

    return NextResponse.json({ orders });
  } catch (err) {
    console.error("GET /api/orders error:", err);
    return NextResponse.json({ error: "Unable to load orders" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 });
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: "Malformed JSON body" }, { status: 400 });
    }

    const parsed = createOrderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid order items" }, { status: 400 });
    }

    const totalAmount = parsed.data.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    await connectDB();
    const created = await Order.create({
      userId: session.user.id,
      userEmail: session.user.email || "",
      items: parsed.data.items,
      totalAmount: Number(totalAmount.toFixed(2)),
      status: "pending",
    });

    return NextResponse.json({ order: created }, { status: 201 });
  } catch (err) {
    console.error("POST /api/orders error:", err);
    return NextResponse.json({ error: "Unable to create order" }, { status: 500 });
  }
}
