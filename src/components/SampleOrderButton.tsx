"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function SampleOrderButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState("");

  async function placeOrder() {
    setLoading(true);
    setFeedback("");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: [
            {
              productId: "1",
              name: "ApexTech Smartphone #1",
              price: 36.99,
              quantity: 1,
            },
          ],
        }),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(body.error || "Failed to place order");
      }
      setFeedback("Sample order placed!");
      router.refresh();
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : "Could not place order");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={placeOrder}
        disabled={loading}
        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
      >
        {loading ? "Placing..." : "Place Sample Order"}
      </button>
      {feedback && <span className="text-xs text-slate-600">{feedback}</span>}
    </div>
  );
}
