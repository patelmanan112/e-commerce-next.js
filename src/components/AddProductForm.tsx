"use client";

import { useActionState, useState, useTransition } from "react";
import { useFormStatus } from "react-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  createProductAction,
  type ProductActionState,
} from "@/actions/product.actions";
import { productSchema } from "@/lib/validations/product.schema";

type ProductSchemaInput = z.input<typeof productSchema>;

const initialActionState: ProductActionState = {
  success: false,
  message: "",
};

function SubmitActionButton({ disabled }: { disabled: boolean }) {
  const { pending } = useFormStatus();
  const isBusy = pending || disabled;
  return (
    <button
      type="submit"
      disabled={isBusy}
      className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {isBusy ? "Saving..." : "Create Product (Server Action)"}
    </button>
  );
}

export function AddProductForm() {
  const [state, formAction, isActionPending] = useActionState(
    createProductAction,
    initialActionState
  );
  const [isTransitionPending, startTransition] = useTransition();
  const [apiStatus, setApiStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [apiLoading, setApiLoading] = useState(false);

  const {
    register,
    trigger,
    getValues,
    reset,
    formState: { errors: clientErrors },
  } = useForm<ProductSchemaInput>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: state.values?.name ?? "",
      description: state.values?.description ?? "",
      price: state.values?.price ?? "",
      category: state.values?.category ?? "electronics",
      stock: state.values?.stock ?? "10",
      imageUrl: state.values?.imageUrl ?? "/images/product-placeholder.svg",
    },
  });

  async function handleFormSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setApiStatus(null);
    const valid = await trigger();
    if (!valid) return;

    const formData = new FormData(e.currentTarget);
    startTransition(() => {
      formAction(formData);
    });
  }

  async function handleApiCreate() {
    setApiStatus(null);
    const valid = await trigger();
    if (!valid) return;

    setApiLoading(true);
    try {
      const vals = getValues();
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(vals),
      });
      const data = (await res.json().catch(() => ({}))) as {
        id?: string;
        name?: string;
        error?: string;
      };
      if (!res.ok) {
        setApiStatus({ type: "error", text: data.error || "API request failed" });
        return;
      }
      setApiStatus({
        type: "success",
        text: `Created "${data.name}" via POST /api/products (ID: ${data.id}).`,
      });
      reset();
    } catch {
      setApiStatus({ type: "error", text: "Network error calling /api/products" });
    } finally {
      setApiLoading(false);
    }
  }

  function getFieldError(field: keyof ProductSchemaInput): string | undefined {
    return (
      (clientErrors[field]?.message as string | undefined) ||
      state.errors?.[field]?.[0]
    );
  }

  const nameError = getFieldError("name");
  const descError = getFieldError("description");
  const priceError = getFieldError("price");
  const categoryError = getFieldError("category");
  const stockError = getFieldError("stock");
  const imageError = getFieldError("imageUrl");

  return (
    <form
      onSubmit={handleFormSubmit}
      noValidate
      className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6"
    >
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-slate-700">
          Product Name
        </label>
        <input
          id="name"
          type="text"
          defaultValue={state.values?.name ?? ""}
          aria-invalid={Boolean(nameError)}
          aria-describedby={nameError ? "name-error" : undefined}
          {...register("name")}
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />
        {nameError && (
          <p id="name-error" role="alert" className="mt-1 text-xs text-red-600">
            {nameError}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-slate-700">
          Description
        </label>
        <textarea
          id="description"
          rows={3}
          defaultValue={state.values?.description ?? ""}
          aria-invalid={Boolean(descError)}
          aria-describedby={descError ? "description-error" : undefined}
          {...register("description")}
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />
        {descError && (
          <p id="description-error" role="alert" className="mt-1 text-xs text-red-600">
            {descError}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="price" className="block text-sm font-medium text-slate-700">
            Price ($)
          </label>
          <input
            id="price"
            type="number"
            step="0.01"
            defaultValue={state.values?.price ?? ""}
            aria-invalid={Boolean(priceError)}
            aria-describedby={priceError ? "price-error" : undefined}
            {...register("price")}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          />
          {priceError && (
            <p id="price-error" role="alert" className="mt-1 text-xs text-red-600">
              {priceError}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="category" className="block text-sm font-medium text-slate-700">
            Category
          </label>
          <select
            id="category"
            defaultValue={state.values?.category ?? "electronics"}
            aria-invalid={Boolean(categoryError)}
            aria-describedby={categoryError ? "category-error" : undefined}
            {...register("category")}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          >
            <option value="electronics">Electronics</option>
            <option value="clothing">Clothing</option>
            <option value="home">Home</option>
            <option value="sports">Sports</option>
          </select>
          {categoryError && (
            <p id="category-error" role="alert" className="mt-1 text-xs text-red-600">
              {categoryError}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="stock" className="block text-sm font-medium text-slate-700">
            Stock
          </label>
          <input
            id="stock"
            type="number"
            defaultValue={state.values?.stock ?? "10"}
            aria-invalid={Boolean(stockError)}
            aria-describedby={stockError ? "stock-error" : undefined}
            {...register("stock")}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          />
          {stockError && (
            <p id="stock-error" role="alert" className="mt-1 text-xs text-red-600">
              {stockError}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="imageUrl" className="block text-sm font-medium text-slate-700">
          Image URL
        </label>
        <input
          id="imageUrl"
          type="text"
          defaultValue={state.values?.imageUrl ?? "/images/product-placeholder.svg"}
          aria-invalid={Boolean(imageError)}
          aria-describedby={imageError ? "imageUrl-error" : undefined}
          {...register("imageUrl")}
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />
        {imageError && (
          <p id="imageUrl-error" role="alert" className="mt-1 text-xs text-red-600">
            {imageError}
          </p>
        )}
      </div>

      {state.message && (
        <p
          role="alert"
          className={`rounded-lg p-3 text-sm ${
            state.success
              ? "bg-emerald-50 text-emerald-700"
              : "bg-red-50 text-red-700"
          }`}
        >
          {state.message}
        </p>
      )}

      {apiStatus && (
        <p
          role="alert"
          className={`rounded-lg p-3 text-sm ${
            apiStatus.type === "success"
              ? "bg-emerald-50 text-emerald-700"
              : "bg-red-50 text-red-700"
          }`}
        >
          {apiStatus.text}
        </p>
      )}

      <div className="flex flex-wrap gap-3">
        <SubmitActionButton disabled={isActionPending || isTransitionPending || apiLoading} />
        <button
          type="button"
          onClick={handleApiCreate}
          disabled={isActionPending || isTransitionPending || apiLoading}
          className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
        >
          {apiLoading ? "Sending..." : "Create via API (/api/products)"}
        </button>
      </div>
    </form>
  );
}
