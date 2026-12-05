"use client";

import type { ProductVariant } from "@/types/product";

interface VariantSelectorProps {
  variants: ProductVariant[];
  selectedVariantId: string;
  onSelect: (variant: ProductVariant) => void;
}

export function VariantSelector({
  variants,
  selectedVariantId,
  onSelect,
}: VariantSelectorProps) {
  if (!variants.length) return null;

  return (
    <div>
      <p className="text-sm font-medium text-slate-700">Select Variant</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {variants.map((variant) => {
          const isSelected = variant.id === selectedVariantId;
          return (
            <button
              key={variant.id}
              type="button"
              onClick={() => onSelect(variant)}
              aria-pressed={isSelected}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition ${
                isSelected
                  ? "border-blue-600 bg-blue-50 text-blue-700 ring-1 ring-blue-600"
                  : "border-slate-300 bg-white text-slate-700 hover:border-slate-400"
              }`}
            >
              <div>{variant.name}</div>
              <div className="mt-0.5 text-[11px] text-slate-500">
                ${variant.price.toFixed(2)} &middot; {variant.stock} left
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
