import { NextResponse } from "next/server";
import { auth } from "@/auth";
import {
  createProductInStore,
  getAllProductsFromStore,
  getProductsFromStore,
} from "@/lib/services/product.service";
import { productSchema } from "@/lib/validations/product.schema";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category") || undefined;
    const subcategory = searchParams.get("subcategory") || undefined;
    const search = searchParams.get("search") || undefined;
    const sort = searchParams.get("sort") || undefined;
    const pageParam = searchParams.get("page");
    const limitParam = searchParams.get("limit");

    if (!pageParam && !limitParam && !subcategory && !search && !sort) {
      const products = getAllProductsFromStore(category);
      return NextResponse.json({ products, total: products.length });
    }

    const page = pageParam ? Number.parseInt(pageParam, 10) || 1 : 1;
    const limit = limitParam ? Number.parseInt(limitParam, 10) || 12 : 12;

    const result = getProductsFromStore({
      category,
      subcategory,
      search,
      sort,
      page,
      limit,
    });

    return NextResponse.json(result);
  } catch (err) {
    console.error("GET /api/products error:", err);
    return NextResponse.json(
      { error: "Unable to load products" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 });
    }
    if (session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 });
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: "Malformed JSON body" }, { status: 400 });
    }

    const parsed = productSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const created = createProductInStore(parsed.data);
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error("POST /api/products error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
