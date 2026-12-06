import Link from "next/link";
import { auth } from "@/auth";

export default async function DashboardPage() {
  const session = await auth();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-900">
        Welcome, {session?.user?.name || "Shopper"}
      </h1>

      <div className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-white p-6 sm:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase text-slate-500">Name</p>
          <p className="mt-1 font-medium text-slate-900">{session?.user?.name}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase text-slate-500">Email</p>
          <p className="mt-1 font-medium text-slate-900">{session?.user?.email}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase text-slate-500">Role</p>
          <p className="mt-1 font-semibold text-blue-600">{session?.user?.role}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase text-slate-500">User ID</p>
          <p className="mt-1 font-mono text-xs text-slate-700">{session?.user?.id}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/dashboard/orders"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          View My Orders
        </Link>
        <Link
          href="/products"
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          Browse Products
        </Link>
      </div>
    </div>
  );
}
