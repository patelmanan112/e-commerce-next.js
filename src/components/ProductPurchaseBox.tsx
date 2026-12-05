"use client";

import { useEffect, useState } from "react";
import type { Product, ProductVariant } from "@/types/product";
import { AddToCartButton } from "./AddToCartButton";
import { QuantitySelector } from "./QuantitySelector";
import { VariantSelector } from "./VariantSelector";

export function ProductPurchaseBox({ product }: { product: Product }) {
  const [liveProduct, setLiveProduct] = useState<Product>(product);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | undefined>(
    product.variants[0]
  );
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    let active = true;
    fetch(`/api/products/${encodeURIComponent(product.id)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: Product | null) => {
        if (active && data) {
          setLiveProduct(data);
        }
      })
      .catch(() => {
        // Keep initial SSR/SSG product data if live refresh fails
      });
    return () => {
      active = false;
    };
  }, [product.id]);

  const activeStock = selectedVariant?.stock ?? liveProduct.stock;

  return (
    <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-baseline justify-between">
        <span className="text-2xl font-bold text-slate-900">
          ${(selectedVariant?.price ?? liveProduct.price).toFixed(2)}
        </span>
        <span className="text-xs font-medium text-slate-500">
          Live Stock: {activeStock} available
        </span>
      </div>

      <VariantSelector
        variants={liveProduct.variants}
        selectedVariantId={selectedVariant?.id ?? ""}
        onSelect={(variant) => {
          setSelectedVariant(variant);
          setQuantity(1);
        }}
      />

      <QuantitySelector
        quantity={quantity}
        max={Math.max(1, activeStock)}
        onChange={setQuantity}
      />

      <AddToCartButton
        product={liveProduct}
        selectedVariant={selectedVariant}
        quantity={quantity}
      />
    </div>
  );
}
