"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { PaginationInfo, Product } from "@/types/product";

export function AdminProductListClient() {
  const [products, setProducts] = useState<Product[]>([]);
  const [pagination, setPagination] = useState<PaginationInfo>({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  async function loadPage(page = 1) {
    setLoading(true);
    try {
      const res = await fetch(`/api/products?page=${page}&limit=10`);
      if (!res.ok) throw new Error("Failed to fetch products");
      const data = (await res.json()) as {
        products: Product[];
        pagination: PaginationInfo;
      };
      setProducts(data.products);
      setPagination(data.pagination);
    } catch (err) {
      setFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Could not load products",
      });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;
    fetch("/api/products?page=1&limit=10")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch products");
        return res.json() as Promise<{
          products: Product[];
          pagination: PaginationInfo;
        }>;
      })
      .then((data) => {
        if (!active) return;
        setProducts(data.products);
        setPagination(data.pagination);
      })
      .catch((err) => {
        if (!active) return;
        setFeedback({
          type: "error",
          text: err instanceof Error ? err.message : "Could not load products",
        });
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function handleQuickRestock(product: Product) {
    setFeedback(null);
    try {
      const res = await fetch(`/api/products/${encodeURIComponent(product.id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stock: product.stock + 5 }),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(body.error || "Update failed");
      }
      setFeedback({
        type: "success",
        text: `Increased stock for "${product.name}" via PATCH /api/products/${product.id}.`,
      });
      await loadPage(pagination.page);
    } catch (err) {
      setFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to update stock",
      });
    }
  }

  async function handleDelete(product: Product) {
    if (!window.confirm(`Delete "${product.name}" via API?`)) return;
    setFeedback(null);
    try {
      const res = await fetch(`/api/products/${encodeURIComponent(product.id)}`, {
        method: "DELETE",
      });
      if (!res.ok && res.status !== 204) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(body.error || "Delete failed");
      }
      setFeedback({
        type: "success",
        text: `Deleted "${product.name}" (204 No Content).`,
      });
      await loadPage(pagination.page);
    } catch (err) {
      setFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to delete product",
      });
    }
  }

  return (
    <div className="space-y-4">
      {feedback && (
        <p
          role="alert"
          className={`rounded-lg p-3 text-sm ${
            feedback.type === "success"
              ? "bg-emerald-50 text-emerald-700"
              : "bg-red-50 text-red-700"
          }`}
        >
          {feedback.text}
        </p>
      )}

      {loading ? (
        <div className="rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500">
          Loading products from /api/products...
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Stock</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono text-xs text-slate-500">{product.id}</td>
                  <td className="px-4 py-3 font-medium text-slate-900">
                    <div className="flex items-center gap-3">
                      <Image
                        src={product.images[0] || "/images/product-placeholder.svg"}
                        alt={product.name}
                        width={44}
                        height={33}
                        className="h-9 w-12 shrink-0 rounded-md border border-slate-200 bg-slate-100 object-cover"
                      />
                      <span>{product.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 capitalize text-slate-600">{product.category}</td>
                  <td className="px-4 py-3 text-slate-900">${product.price.toFixed(2)}</td>
                  <td className="px-4 py-3 text-slate-700">{product.stock}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-2">
                      <Link
                        href={`/admin/products/${product.id}/edit`}
                        className="rounded border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                      >
                        Edit
                      </Link>
                      <button
                        type="button"
                        onClick={() => void handleQuickRestock(product)}
                        className="rounded border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 hover:bg-blue-100"
                      >
                        +5 Stock
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDelete(product)}
                        className="rounded border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-100"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex items-center justify-between text-sm text-slate-600">
        <span>
          Page {pagination.page} of {pagination.totalPages} ({pagination.total} products)
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={loading || pagination.page <= 1}
            onClick={() => void loadPage(pagination.page - 1)}
            className="rounded border border-slate-300 px-3 py-1.5 hover:bg-slate-50 disabled:opacity-40"
          >
            Previous
          </button>
          <button
            type="button"
            disabled={loading || pagination.page >= pagination.totalPages}
            onClick={() => void loadPage(pagination.page + 1)}
            className="rounded border border-slate-300 px-3 py-1.5 hover:bg-slate-50 disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
