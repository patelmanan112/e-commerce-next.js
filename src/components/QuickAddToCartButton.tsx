"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/hooks/useCart";
import type { Product } from "@/types/product";

interface QuickAddToCartButtonProps {
  product: Product;
  className?: string;
}

export function QuickAddToCartButton({
  product,
  className = "",
}: QuickAddToCartButtonProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 1600);
    return () => clearTimeout(timer);
  }, [added]);

  const defaultVariant = product.variants?.[0];
  const price = defaultVariant?.price ?? product.price;
  const inStock = (defaultVariant?.stock ?? product.stock) > 0;

  function handleClick() {
    if (!inStock) return;
    addItem({
      productId: product.id,
      variantId: defaultVariant?.id,
      name: defaultVariant ? `${product.name} (${defaultVariant.name})` : product.name,
      price,
      quantity: 1,
      image: product.images[0],
    });
    setAdded(true);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={!inStock}
      className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
        !inStock
          ? "cursor-not-allowed bg-slate-200 text-slate-500"
          : added
            ? "bg-emerald-600 text-white"
            : "bg-blue-600 text-white hover:bg-blue-700"
      } ${className}`}
    >
      {!inStock ? "Out of Stock" : added ? "Added ✓" : "Add to Cart"}
    </button>
  );
}
