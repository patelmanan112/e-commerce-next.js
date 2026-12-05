import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackButton } from "@/components/BackButton";
import { ProductDetailsShell } from "@/components/ProductDetailsShell";
import { ProductPurchaseBox } from "@/components/ProductPurchaseBox";
import { fetchProductByIdFromApi } from "@/lib/api/express";

export const revalidate = 60;

export async function generateStaticParams() {
  return Array.from({ length: 10 }, (_, idx) => ({
    id: String(idx + 1),
  }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (id === "trigger-error") {
    throw new Error("Simulated product loading error");
  }

  const product = await fetchProductByIdFromApi(id);
  if (!product) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <BackButton />
        <Link href="/products" className="text-sm font-medium text-blue-600 hover:underline">
          All Products
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="space-y-3">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
            <Image
              src={product.images[0] || "/images/product-placeholder.svg"}
              alt={product.name}
              width={600}
              height={450}
              className="h-full w-full object-cover"
              priority
            />
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((imgUrl, idx) => (
                <div
                  key={`${imgUrl}-${idx}`}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50"
                >
                  <Image
                    src={imgUrl}
                    alt={`${product.name} view ${idx + 1}`}
                    width={160}
                    height={120}
                    className="h-20 w-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
              {product.category} / {product.subcategory} &middot; Product ID: {product.id}
            </p>
            <h1 className="mt-1 text-3xl font-bold text-slate-900">{product.name}</h1>
            <p className="mt-2 text-sm text-slate-600">{product.description}</p>
          </div>

          <ProductDetailsShell>
            <dl className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <dt className="text-slate-500">Brand</dt>
                <dd className="font-semibold text-slate-900">{product.brand}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Category</dt>
                <dd className="font-semibold capitalize text-slate-900">{product.category}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Rating</dt>
                <dd className="font-semibold text-amber-600">&#9733; {product.rating.toFixed(1)} / 5</dd>
              </div>
              <div>
                <dt className="text-slate-500">Stock</dt>
                <dd className="font-semibold text-slate-900">{product.stock} units</dd>
              </div>
            </dl>
          </ProductDetailsShell>

          <ProductPurchaseBox product={product} />
        </div>
      </div>
    </div>
  );
}
