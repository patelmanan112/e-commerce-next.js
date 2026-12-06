"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface OrderItem {
  id: string;
  userEmail: string;
  totalAmount: number;
  status: string;
  createdAt: string;
}

export function AdminOrdersClient({ initialOrders }: { initialOrders: OrderItem[] }) {
  const router = useRouter();
  const [orders, setOrders] = useState(initialOrders);
  const [feedback, setFeedback] = useState("");

  async function updateStatus(orderId: string, status: string) {
    setFeedback("");
    const res = await fetch(`/api/orders/${encodeURIComponent(orderId)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (!res.ok) {
      setFeedback("Failed to update order status");
      return;
    }
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
    setFeedback(`Updated order ${orderId} to "${status}".`);
    router.refresh();
  }

  return (
    <div className="space-y-4">
      {feedback && (
        <p role="status" className="rounded-lg bg-blue-50 p-3 text-sm text-blue-700">
          {feedback}
        </p>
      )}

      {orders.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
          No orders in database yet.
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <div
              key={order.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 text-sm"
            >
              <div>
                <p className="font-mono text-xs text-slate-500">Order #{order.id}</p>
                <p className="font-semibold text-slate-900">
                  {order.userEmail} &middot; ${order.totalAmount.toFixed(2)}
                </p>
                <p className="text-xs text-slate-500">{order.createdAt}</p>
              </div>
              <select
                value={order.status}
                onChange={(e) => void updateStatus(order.id, e.target.value)}
                aria-label={`Order status for ${order.id}`}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
              >
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="shipped">Shipped</option>
                <option value="delivered">Delivered</option>
              </select>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
