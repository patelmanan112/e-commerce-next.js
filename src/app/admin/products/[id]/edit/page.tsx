import Link from "next/link";
import { notFound } from "next/navigation";
import { EditProductForm } from "@/components/EditProductForm";
import { getProductByIdFromStore } from "@/lib/services/product.service";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductByIdFromStore(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Edit Product #{product.id}
          </h1>
          <p className="text-sm text-slate-600">{product.name}</p>
        </div>
        <Link href="/admin" className="text-sm font-medium text-blue-600 hover:underline">
          &larr; Back to Admin
        </Link>
      </div>

      <EditProductForm product={product} />
    </div>
  );
}
