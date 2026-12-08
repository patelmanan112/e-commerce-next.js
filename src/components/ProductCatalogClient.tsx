"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { QuickAddToCartButton } from "@/components/QuickAddToCartButton";
import type { PaginationInfo, Product } from "@/types/product";

interface ProductCatalogClientProps {
  initialProducts: Product[];
  initialPagination: PaginationInfo;
  initialFilters: {
    search: string;
    category: string;
    subcategory: string;
    sort: string;
    page: number;
  };
}

export function ProductCatalogClient({
  initialProducts,
  initialPagination,
  initialFilters,
}: ProductCatalogClientProps) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [pagination, setPagination] = useState<PaginationInfo>(initialPagination);
  const [search, setSearch] = useState(initialFilters.search);
  const [category, setCategory] = useState(initialFilters.category);
  const [sort, setSort] = useState(initialFilters.sort);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  async function applyFilters(next: {
    search?: string;
    category?: string;
    sort?: string;
    page?: number;
  }) {
    const qSearch = next.search ?? search;
    const qCategory = next.category ?? category;
    const qSort = next.sort ?? sort;
    const qPage = next.page ?? 1;

    setLoading(true);
    setError("");
    setStatusMessage("");

    try {
      const params = new URLSearchParams();
      if (qSearch.trim()) params.set("search", qSearch.trim());
      if (qCategory) params.set("category", qCategory);
      if (qSort) params.set("sort", qSort);
      params.set("page", String(qPage));
      params.set("limit", "12");

      const res = await fetch(`/api/products?${params.toString()}`);
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(body.error || "Failed to fetch products");
      }

      const data = (await res.json()) as {
        products: Product[];
        pagination: PaginationInfo;
      };
      setProducts(data.products);
      setPagination(data.pagination);
      setStatusMessage(
        `Loaded ${data.products.length} of ${data.pagination.total} matching products.`
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load products");
    } finally {
      setLoading(false);
    }
  }

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    void applyFilters({ page: 1 });
  }

  function handleReset() {
    setSearch("");
    setCategory("");
    setSort("");
    void applyFilters({ search: "", category: "", sort: "", page: 1 });
  }

  return (
    <div className="space-y-6">
      {/* Interactive Client Search & Filter Bar */}
      <form
        onSubmit={handleFormSubmit}
        className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-4"
      >
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products or brands..."
          aria-label="Search products"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />

        <select
          value={category}
          onChange={(e) => {
            const val = e.target.value;
            setCategory(val);
            void applyFilters({ category: val, page: 1 });
          }}
          aria-label="Filter by category"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        >
          <option value="">All Categories</option>
          <option value="electronics">Electronics</option>
          <option value="clothing">Clothing</option>
          <option value="home">Home</option>
          <option value="sports">Sports</option>
        </select>

        <select
          value={sort}
          onChange={(e) => {
            const val = e.target.value;
            setSort(val);
            void applyFilters({ sort: val, page: 1 });
          }}
          aria-label="Sort products"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        >
          <option value="">Default Sort</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
          <option value="name">Name (A-Z)</option>
        </select>

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
          >
            {loading ? "Loading..." : "Filter"}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Reset
          </button>
        </div>
      </form>

      {error && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}
      {statusMessage && !error && (
        <p role="status" className="text-xs text-slate-500">
          {statusMessage}
        </p>
      )}

      {/* Product Grid */}
      {products.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center text-slate-500">
          No products matched your filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <div
              key={product.id}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition hover:border-blue-400 hover:shadow-sm"
            >
              <Link href={`/products/${product.id}`} className="block">
                <div className="aspect-[4/3] overflow-hidden rounded-lg bg-slate-100">
                  <Image
                    src={product.images[0] || "/images/product-placeholder.svg"}
                    alt={product.name}
                    width={400}
                    height={300}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="mt-3 space-y-1">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-medium uppercase text-blue-600">
                      {product.category}
                    </span>
                    <span>&#9733; {product.rating.toFixed(1)}</span>
                  </div>
                  <h3 className="font-semibold text-slate-900 group-hover:text-blue-600">
                    {product.name}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {product.brand} &middot; Stock: {product.stock}
                  </p>
                </div>
              </Link>
              <div className="mt-3 flex items-center justify-between gap-2 pt-2">
                <p className="text-base font-bold text-slate-900">
                  ${product.price.toFixed(2)}
                </p>
                <QuickAddToCartButton product={product} />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm">
        <span className="text-slate-600">
          Page <strong>{pagination.page}</strong> of{" "}
          <strong>{pagination.totalPages}</strong> ({pagination.total} total products)
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={loading || pagination.page <= 1}
            onClick={() => void applyFilters({ page: pagination.page - 1 })}
            className="rounded-md border border-slate-300 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40"
          >
            Previous
          </button>
          <button
            type="button"
            disabled={loading || pagination.page >= pagination.totalPages}
            onClick={() => void applyFilters({ page: pagination.page + 1 })}
            className="rounded-md border border-slate-300 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
