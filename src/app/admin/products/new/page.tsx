import Link from "next/link";
import { AddProductForm } from "@/components/AddProductForm";

export default function NewProductPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Add New Product</h1>
          <p className="text-sm text-slate-600">
            Validated with shared Zod schema on both client and server.
          </p>
        </div>
        <Link href="/admin" className="text-sm font-medium text-blue-600 hover:underline">
          &larr; Back to Admin
        </Link>
      </div>

      <AddProductForm />
    </div>
  );
}
