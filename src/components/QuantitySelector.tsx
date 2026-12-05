"use client";

interface QuantitySelectorProps {
  quantity: number;
  max?: number;
  onChange: (nextQuantity: number) => void;
}

export function QuantitySelector({
  quantity,
  max = 99,
  onChange,
}: QuantitySelectorProps) {
  function decrease() {
    onChange(Math.max(1, quantity - 1));
  }

  function increase() {
    onChange(Math.min(max, quantity + 1));
  }

  return (
    <div>
      <p className="text-sm font-medium text-slate-700">Quantity</p>
      <div className="mt-2 inline-flex items-center rounded-lg border border-slate-300 bg-white">
        <button
          type="button"
          onClick={decrease}
          disabled={quantity <= 1}
          aria-label="Decrease quantity"
          className="px-3 py-1.5 text-base font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40"
        >
          -
        </button>
        <span className="min-w-[2.5rem] text-center text-sm font-semibold text-slate-900">
          {quantity}
        </span>
        <button
          type="button"
          onClick={increase}
          disabled={quantity >= max}
          aria-label="Increase quantity"
          className="px-3 py-1.5 text-base font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40"
        >
          +
        </button>
      </div>
    </div>
  );
}
