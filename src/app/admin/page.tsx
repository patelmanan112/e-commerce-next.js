import Link from "next/link";
import { AdminProductListClient } from "@/components/AdminProductListClient";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Product Catalog Management</h1>
          <p className="text-sm text-slate-600">
            Create, edit, restock, and delete products via Server Actions or API routes.
          </p>
        </div>
        <Link
          href="/admin/products/new"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          + Add Product
        </Link>
      </div>

      <AdminProductListClient />
    </div>
  );
}
