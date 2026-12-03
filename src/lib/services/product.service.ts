import fs from "node:fs";
import path from "node:path";
import type { Product, ProductListResponse } from "@/types/product";
import type { ProductFormValues } from "@/lib/validations/product.schema";

const DATA_PATH = path.resolve(process.cwd(), "data", "product.json");

function readProductsFile(): Product[] {
  const raw = fs.readFileSync(DATA_PATH, "utf-8");
  return JSON.parse(raw) as Product[];
}

function writeProductsFile(products: Product[]): void {
  fs.writeFileSync(DATA_PATH, JSON.stringify(products), "utf-8");
}

export interface ProductQueryOptions {
  category?: string;
  subcategory?: string;
  search?: string;
  sort?: string;
  page?: number;
  limit?: number;
}

export function getProductsFromStore(options: ProductQueryOptions = {}): ProductListResponse {
  let products = readProductsFile();

  if (options.category) {
    const cat = options.category.toLowerCase();
    products = products.filter((p) => p.category.toLowerCase() === cat);
  }

  if (options.subcategory) {
    const sub = options.subcategory.toLowerCase();
    products = products.filter((p) => p.subcategory.toLowerCase() === sub);
  }

  if (options.search) {
    const q = options.search.toLowerCase().trim();
    if (q) {
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q)
      );
    }
  }

  if (options.sort === "price-asc") {
    products = [...products].sort((a, b) => a.price - b.price);
  } else if (options.sort === "price-desc") {
    products = [...products].sort((a, b) => b.price - a.price);
  } else if (options.sort === "rating") {
    products = [...products].sort((a, b) => b.rating - a.rating);
  } else if (options.sort === "name") {
    products = [...products].sort((a, b) => a.name.localeCompare(b.name));
  }

  const page = Math.max(1, options.page || 1);
  const limit = Math.min(100, Math.max(1, options.limit || 12));
  const total = products.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const start = (page - 1) * limit;

  return {
    products: products.slice(start, start + limit),
    pagination: { page, limit, total, totalPages },
  };
}

export function getAllProductsFromStore(category?: string): Product[] {
  const products = readProductsFile();
  if (!category) return products;
  const cat = category.toLowerCase();
  return products.filter((p) => p.category.toLowerCase() === cat);
}

export function getProductByIdFromStore(id: string): Product | null {
  if (!id || !/^[a-zA-Z0-9_-]+$/.test(id)) {
    return null;
  }
  const products = readProductsFile();
  return products.find((p) => String(p.id) === String(id)) ?? null;
}

export function createProductInStore(input: ProductFormValues): Product {
  const products = readProductsFile();
  const numericIds = products
    .map((p) => Number.parseInt(p.id, 10))
    .filter((n) => !Number.isNaN(n));
  const nextId = String((numericIds.length ? Math.max(...numericIds) : 0) + 1);

  const newProduct: Product = {
    id: nextId,
    name: input.name,
    description: input.description,
    price: Number(input.price),
    brand: "NextMart",
    category: input.category.toLowerCase(),
    subcategory: "general",
    rating: 4.5,
    images: [input.imageUrl],
    stock: Number(input.stock),
    variants: [
      {
        id: `${nextId}-v1`,
        name: "Default / Standard",
        color: "Standard",
        size: "Standard",
        price: Number(input.price),
        stock: Number(input.stock),
        sku: `NM-${nextId}-V1`,
      },
    ],
  };

  products.unshift(newProduct);
  writeProductsFile(products);
  return newProduct;
}

export function replaceProductInStore(id: string, input: ProductFormValues): Product | null {
  const products = readProductsFile();
  const idx = products.findIndex((p) => String(p.id) === String(id));
  if (idx === -1) return null;

  const existing = products[idx];
  const updated: Product = {
    ...existing,
    name: input.name,
    description: input.description,
    price: Number(input.price),
    category: input.category.toLowerCase(),
    stock: Number(input.stock),
    images: [input.imageUrl],
  };

  products[idx] = updated;
  writeProductsFile(products);
  return updated;
}

export function patchProductInStore(
  id: string,
  input: Partial<ProductFormValues>
): Product | null {
  const products = readProductsFile();
  const idx = products.findIndex((p) => String(p.id) === String(id));
  if (idx === -1) return null;

  const existing = products[idx];
  const updated: Product = {
    ...existing,
    ...(input.name !== undefined ? { name: input.name } : {}),
    ...(input.description !== undefined ? { description: input.description } : {}),
    ...(input.price !== undefined ? { price: Number(input.price) } : {}),
    ...(input.category !== undefined ? { category: input.category.toLowerCase() } : {}),
    ...(input.stock !== undefined ? { stock: Number(input.stock) } : {}),
    ...(input.imageUrl !== undefined ? { images: [input.imageUrl] } : {}),
  };

  products[idx] = updated;
  writeProductsFile(products);
  return updated;
}

export function deleteProductFromStore(id: string): boolean {
  const products = readProductsFile();
  const next = products.filter((p) => String(p.id) !== String(id));
  if (next.length === products.length) return false;
  writeProductsFile(next);
  return true;
}
