"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useCart } from "@/hooks/useCart";

export function CartPageClient() {
  const { items, updateQuantity, removeItem, clearCart, totalItems, subtotal } = useCart();
  const { status } = useSession();
  const router = useRouter();
  const [placingOrder, setPlacingOrder] = useState(false);
  const [orderFeedback, setOrderFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  async function handleCheckout() {
    if (items.length === 0) return;

    if (status !== "authenticated") {
      router.push("/login?callbackUrl=/cart");
      return;
    }

    setPlacingOrder(true);
    setOrderFeedback(null);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((item) => ({
            productId: item.productId,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
          })),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        order?: { _id?: string };
      };
      if (!res.ok) {
        throw new Error(data.error || "Failed to place order");
      }
      clearCart();
      setOrderFeedback({
        type: "success",
        text: "Order placed successfully! View it in your Dashboard Orders.",
      });
      router.refresh();
    } catch (err) {
      setOrderFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Unable to place order",
      });
    } finally {
      setPlacingOrder(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Shopping Cart</h1>
          <p className="mt-1 text-sm text-slate-600">
            {totalItems === 0
              ? "Your cart is currently empty."
              : `You have ${totalItems} item${totalItems === 1 ? "" : "s"} in your cart.`}
          </p>
        </div>
        <Link
          href="/products"
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Continue Shopping
        </Link>
      </div>

      {orderFeedback && (
        <div
          role="status"
          className={`mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl p-4 text-sm ${
            orderFeedback.type === "success"
              ? "bg-emerald-50 text-emerald-800"
              : "bg-red-50 text-red-700"
          }`}
        >
          <span>{orderFeedback.text}</span>
          {orderFeedback.type === "success" && (
            <Link href="/dashboard/orders" className="font-semibold underline">
              Go to Orders &rarr;
            </Link>
          )}
        </div>
      )}

      {items.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center">
          <p className="text-base font-medium text-slate-700">No items added yet.</p>
          <p className="mt-1 text-sm text-slate-500">
            Browse our catalog and click &ldquo;Add to Cart&rdquo; on any product.
          </p>
          <Link
            href="/products"
            className="mt-5 inline-block rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {items.map((item) => (
              <div
                key={`${item.productId}-${item.variantId ?? "default"}`}
                className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  <Link
                    href={`/products/${item.productId}`}
                    className="h-20 w-24 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-100"
                  >
                    <Image
                      src={item.image || "/images/product-placeholder.svg"}
                      alt={item.name}
                      width={96}
                      height={80}
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div>
                    <Link
                      href={`/products/${item.productId}`}
                      className="font-semibold text-slate-900 hover:text-blue-600"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-1 text-sm font-medium text-slate-600">
                      ${item.price.toFixed(2)} each
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="flex items-center rounded-lg border border-slate-300">
                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${item.name}`}
                      onClick={() =>
                        updateQuantity(item.productId, item.quantity - 1, item.variantId)
                      }
                      className="px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                    >
                      -
                    </button>
                    <span className="min-w-8 text-center text-sm font-semibold text-slate-900">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase quantity of ${item.name}`}
                      onClick={() =>
                        updateQuantity(item.productId, item.quantity + 1, item.variantId)
                      }
                      className="px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                    >
                      +
                    </button>
                  </div>

                  <p className="w-20 text-right text-sm font-bold text-slate-900">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>

                  <button
                    type="button"
                    onClick={() => removeItem(item.productId, item.variantId)}
                    className="rounded-md px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="h-fit rounded-xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-lg font-bold text-slate-900">Order Summary</h2>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between text-slate-600">
                <dt>Items ({totalItems})</dt>
                <dd>${subtotal.toFixed(2)}</dd>
              </div>
              <div className="flex justify-between text-slate-600">
                <dt>Shipping</dt>
                <dd className="font-medium text-emerald-600">Free</dd>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-3 text-base font-bold text-slate-900">
                <dt>Total</dt>
                <dd>${subtotal.toFixed(2)}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={handleCheckout}
              disabled={placingOrder}
              className="mt-6 w-full rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
            >
              {placingOrder
                ? "Placing Order..."
                : status === "authenticated"
                  ? "Place Order"
                  : "Sign In to Place Order"}
            </button>

            <button
              type="button"
              onClick={clearCart}
              className="mt-3 w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100"
            >
              Clear Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
