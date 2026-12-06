import { AdminOrdersClient } from "@/components/AdminOrdersClient";
import { connectDB } from "@/lib/mongodb";
import { Order } from "@/models/Order";

export default async function AdminOrdersPage() {
  let orders: Array<{
    id: string;
    userEmail: string;
    totalAmount: number;
    status: string;
    createdAt: string;
  }> = [];
  let dbError = "";

  try {
    await connectDB();
    const docs = await Order.find({}).sort({ createdAt: -1 }).lean();
    orders = docs.map((doc) => ({
      id: doc._id.toString(),
      userEmail: doc.userEmail,
      totalAmount: doc.totalAmount,
      status: doc.status,
      createdAt: new Date(doc.createdAt).toLocaleString(),
    }));
  } catch {
    dbError = "Unable to connect to MongoDB to load customer orders.";
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Order Management</h1>
        <p className="text-sm text-slate-600">
          Administrator view of all customer orders.
        </p>
      </div>

      {dbError ? (
        <p role="alert" className="rounded-lg bg-amber-50 p-4 text-sm text-amber-800">
          {dbError}
        </p>
      ) : (
        <AdminOrdersClient initialOrders={orders} />
      )}
    </div>
  );
}
