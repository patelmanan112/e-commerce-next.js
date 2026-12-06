"use client";

import { useActionState, useState } from "react";
import { useRouter } from "next/navigation";
import {
  deleteProductAction,
  updateProductAction,
  type ProductActionState,
} from "@/actions/product.actions";
import type { Product } from "@/types/product";

const initialState: ProductActionState = {
  success: false,
  message: "",
};

export function EditProductForm({ product }: { product: Product }) {
  const router = useRouter();
  const boundUpdateAction = updateProductAction.bind(null, product.id);
  const boundDeleteAction = deleteProductAction.bind(null, product.id);

  const [updateState, updateFormAction, isUpdating] = useActionState(
    boundUpdateAction,
    initialState
  );
  const [deleteState, deleteFormAction, isDeleting] = useActionState(
    boundDeleteAction,
    initialState
  );

  const [apiFeedback, setApiFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [apiBusy, setApiBusy] = useState(false);

  async function handleApiUpdate(formElement: HTMLFormElement) {
    setApiFeedback(null);
    setApiBusy(true);
    try {
      const fd = new FormData(formElement);
      const payload = {
        name: String(fd.get("name") ?? ""),
        description: String(fd.get("description") ?? ""),
        price: Number(fd.get("price") ?? 0),
        category: String(fd.get("category") ?? ""),
        stock: Number(fd.get("stock") ?? 0),
        imageUrl: String(fd.get("imageUrl") ?? ""),
      };

      const res = await fetch(`/api/products/${encodeURIComponent(product.id)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setApiFeedback({ type: "error", text: data.error || "API update failed" });
        return;
      }
      setApiFeedback({ type: "success", text: "Product updated via PUT /api/products/[id]." });
      router.refresh();
    } catch {
      setApiFeedback({ type: "error", text: "Network error updating product" });
    } finally {
      setApiBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      <form
        id="edit-product-form"
        action={updateFormAction}
        className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6"
      >
        <div>
          <label htmlFor="edit-name" className="block text-sm font-medium text-slate-700">
            Product Name
          </label>
          <input
            id="edit-name"
            name="name"
            type="text"
            defaultValue={updateState.values?.name ?? product.name}
            aria-invalid={Boolean(updateState.errors?.name)}
            aria-describedby={updateState.errors?.name ? "edit-name-error" : undefined}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          />
          {updateState.errors?.name?.[0] && (
            <p id="edit-name-error" role="alert" className="mt-1 text-xs text-red-600">
              {updateState.errors.name[0]}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="edit-description" className="block text-sm font-medium text-slate-700">
            Description
          </label>
          <textarea
            id="edit-description"
            name="description"
            rows={3}
            defaultValue={updateState.values?.description ?? product.description}
            aria-invalid={Boolean(updateState.errors?.description)}
            aria-describedby={updateState.errors?.description ? "edit-desc-error" : undefined}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          />
          {updateState.errors?.description?.[0] && (
            <p id="edit-desc-error" role="alert" className="mt-1 text-xs text-red-600">
              {updateState.errors.description[0]}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="edit-price" className="block text-sm font-medium text-slate-700">
              Price ($)
            </label>
            <input
              id="edit-price"
              name="price"
              type="number"
              step="0.01"
              defaultValue={updateState.values?.price ?? String(product.price)}
              aria-invalid={Boolean(updateState.errors?.price)}
              aria-describedby={updateState.errors?.price ? "edit-price-error" : undefined}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            />
            {updateState.errors?.price?.[0] && (
              <p id="edit-price-error" role="alert" className="mt-1 text-xs text-red-600">
                {updateState.errors.price[0]}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="edit-category" className="block text-sm font-medium text-slate-700">
              Category
            </label>
            <select
              id="edit-category"
              name="category"
              defaultValue={updateState.values?.category ?? product.category}
              aria-invalid={Boolean(updateState.errors?.category)}
              aria-describedby={updateState.errors?.category ? "edit-cat-error" : undefined}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            >
              <option value="electronics">Electronics</option>
              <option value="clothing">Clothing</option>
              <option value="home">Home</option>
              <option value="sports">Sports</option>
            </select>
            {updateState.errors?.category?.[0] && (
              <p id="edit-cat-error" role="alert" className="mt-1 text-xs text-red-600">
                {updateState.errors.category[0]}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="edit-stock" className="block text-sm font-medium text-slate-700">
              Stock
            </label>
            <input
              id="edit-stock"
              name="stock"
              type="number"
              defaultValue={updateState.values?.stock ?? String(product.stock)}
              aria-invalid={Boolean(updateState.errors?.stock)}
              aria-describedby={updateState.errors?.stock ? "edit-stock-error" : undefined}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            />
            {updateState.errors?.stock?.[0] && (
              <p id="edit-stock-error" role="alert" className="mt-1 text-xs text-red-600">
                {updateState.errors.stock[0]}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="edit-imageUrl" className="block text-sm font-medium text-slate-700">
            Image URL
          </label>
          <input
            id="edit-imageUrl"
            name="imageUrl"
            type="text"
            defaultValue={
              updateState.values?.imageUrl ??
              product.images[0] ??
              "/images/product-placeholder.svg"
            }
            aria-invalid={Boolean(updateState.errors?.imageUrl)}
            aria-describedby={updateState.errors?.imageUrl ? "edit-img-error" : undefined}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          />
          {updateState.errors?.imageUrl?.[0] && (
            <p id="edit-img-error" role="alert" className="mt-1 text-xs text-red-600">
              {updateState.errors.imageUrl[0]}
            </p>
          )}
        </div>

        {updateState.message && (
          <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
            {updateState.message}
          </p>
        )}

        {apiFeedback && (
          <p
            role="alert"
            className={`rounded-lg p-3 text-sm ${
              apiFeedback.type === "success"
                ? "bg-emerald-50 text-emerald-700"
                : "bg-red-50 text-red-700"
            }`}
          >
            {apiFeedback.text}
          </p>
        )}

        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={isUpdating || apiBusy}
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
          >
            {isUpdating ? "Updating..." : "Update Product (Server Action)"}
          </button>
          <button
            type="button"
            disabled={isUpdating || apiBusy}
            onClick={() => {
              const form = document.getElementById("edit-product-form") as HTMLFormElement | null;
              if (form) void handleApiUpdate(form);
            }}
            className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
          >
            {apiBusy ? "Saving..." : "Update via API (PUT)"}
          </button>
        </div>
      </form>

      {/* Delete Server Action with Confirmation */}
      <form
        action={deleteFormAction}
        onSubmit={(e) => {
          if (!window.confirm(`Are you sure you want to delete "${product.name}"?`)) {
            e.preventDefault();
          }
        }}
        className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-red-200 bg-red-50 p-5"
      >
        <div>
          <h3 className="text-sm font-bold text-red-900">Danger Zone</h3>
          <p className="text-xs text-red-700">
            Permanently remove this product from the catalog.
          </p>
          {deleteState.message && (
            <p role="alert" className="mt-1 text-xs font-semibold text-red-800">
              {deleteState.message}
            </p>
          )}
        </div>
        <button
          type="submit"
          disabled={isDeleting}
          className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
        >
          {isDeleting ? "Deleting..." : "Delete Product"}
        </button>
      </form>
    </div>
  );
}
