import {
  getProductByIdFromStore,
  getProductsFromStore,
  type ProductQueryOptions,
} from "@/lib/services/product.service";
import type { Product, ProductListResponse } from "@/types/product";

const EXPRESS_API_URL = process.env.EXPRESS_API_URL || "http://localhost:4000";

export async function fetchProductsFromApi(
  options: ProductQueryOptions = {}
): Promise<ProductListResponse> {
  const params = new URLSearchParams();
  if (options.category) params.set("category", options.category);
  if (options.subcategory) params.set("subcategory", options.subcategory);
  if (options.search) params.set("search", options.search);
  if (options.sort) params.set("sort", options.sort);
  if (options.page) params.set("page", String(options.page));
  if (options.limit) params.set("limit", String(options.limit));

  const url = `${EXPRESS_API_URL}/products?${params.toString()}`;

  try {
    const res = await fetch(url, { next: { revalidate: 60 } });
    if (!res.ok) {
      throw new Error(`Express API returned ${res.status}`);
    }
    return (await res.json()) as ProductListResponse;
  } catch {
    // Fallback to local JSON store if Express server is offline (e.g. during static build)
    return getProductsFromStore(options);
  }
}

export async function fetchProductByIdFromApi(id: string): Promise<Product | null> {
  const url = `${EXPRESS_API_URL}/products/${encodeURIComponent(id)}`;

  try {
    const res = await fetch(url, { next: { revalidate: 60 } });
    if (res.status === 404 || res.status === 400) {
      return null;
    }
    if (!res.ok) {
      throw new Error(`Express API returned ${res.status}`);
    }
    return (await res.json()) as Product;
  } catch {
    return getProductByIdFromStore(id);
  }
}
