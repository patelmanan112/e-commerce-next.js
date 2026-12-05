"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/hooks/useCart";
import type { Product, ProductVariant } from "@/types/product";

interface AddToCartButtonProps {
  product: Product;
  selectedVariant?: ProductVariant;
  quantity: number;
}

export function AddToCartButton({
  product,
  selectedVariant,
  quantity,
}: AddToCartButtonProps) {
  const { addItem, totalItems } = useCart();
  const [addedMessage, setAddedMessage] = useState("");

  const effectivePrice = selectedVariant?.price ?? product.price;
  const effectiveStock = selectedVariant?.stock ?? product.stock;

  function handleAdd() {
    addItem({
      productId: product.id,
      variantId: selectedVariant?.id,
      name: selectedVariant ? `${product.name} (${selectedVariant.name})` : product.name,
      price: effectivePrice,
      quantity,
      image: product.images[0],
    });
    setAddedMessage(
      `Added ${quantity} × ${product.name}${
        selectedVariant ? ` (${selectedVariant.name})` : ""
      } to cart.`
    );
  }

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={handleAdd}
        disabled={effectiveStock <= 0}
        className="w-full rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400"
      >
        {effectiveStock > 0
          ? `Add to Cart — $${(effectivePrice * quantity).toFixed(2)}`
          : "Out of Stock"}
      </button>

      {addedMessage && (
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-emerald-50 p-3 text-xs font-medium text-emerald-700"
        >
          <span>
            {addedMessage} (Cart: {totalItems} item{totalItems === 1 ? "" : "s"})
          </span>
          <Link href="/cart" className="font-semibold text-emerald-800 underline">
            View Cart &rarr;
          </Link>
        </div>
      )}
    </div>
  );
}
