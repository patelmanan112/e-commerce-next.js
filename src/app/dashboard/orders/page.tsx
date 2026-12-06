import { auth } from "@/auth";
import { SampleOrderButton } from "@/components/SampleOrderButton";
import { connectDB } from "@/lib/mongodb";
import { Order } from "@/models/Order";

export default async function UserOrdersPage() {
  const session = await auth();
  const userId = session?.user?.id || "";

  let orders: Array<{
    id: string;
    totalAmount: number;
    status: string;
    createdAt: string;
    itemsCount: number;
  }> = [];
  let dbError = "";

  try {
    await connectDB();
    const docs = await Order.find({ userId }).sort({ createdAt: -1 }).lean();
    orders = docs.map((doc) => ({
      id: doc._id.toString(),
      totalAmount: doc.totalAmount,
      status: doc.status,
      createdAt: new Date(doc.createdAt).toLocaleDateString(),
      itemsCount: doc.items.reduce((acc, item) => acc + item.quantity, 0),
    }));
  } catch {
    dbError = "Unable to connect to MongoDB to load orders.";
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Orders</h1>
          <p className="text-sm text-slate-600">
            Showing orders belonging only to your account.
          </p>
        </div>
        <SampleOrderButton />
      </div>

      {dbError && (
        <p role="alert" className="rounded-lg bg-amber-50 p-4 text-sm text-amber-800">
          {dbError}
        </p>
      )}

      {orders.length === 0 && !dbError ? (
        <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
          You have no orders yet.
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
                  {order.itemsCount} item(s) &middot; ${order.totalAmount.toFixed(2)}
                </p>
                <p className="text-xs text-slate-500">Placed: {order.createdAt}</p>
              </div>
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold capitalize text-blue-700">
                {order.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
