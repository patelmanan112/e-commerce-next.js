import Image from "next/image";
import Link from "next/link";
import { QuickAddToCartButton } from "@/components/QuickAddToCartButton";
import { fetchProductsFromApi } from "@/lib/api/express";

export default async function MobileCategoryPage() {
  const { products } = await fetchProductsFromApi({
    category: "electronics",
    subcategory: "mobile",
    limit: 6,
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <Link href="/categories" className="hover:text-blue-600">
          Categories
        </Link>
        <span>/</span>
        <Link href="/categories/electronics" className="hover:text-blue-600">
          Electronics
        </Link>
        <span>/</span>
        <span className="font-medium text-slate-900">Mobile</span>
      </div>

      <h1 className="mt-4 text-3xl font-bold text-slate-900">Mobile Devices</h1>
      <p className="mt-1 text-slate-600">
        Nested category route: <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm">/categories/electronics/mobile</code>
      </p>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <div
            key={product.id}
            className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition hover:border-blue-400 hover:shadow-sm"
          >
            <Link href={`/products/${product.id}`} className="block">
              <div className="aspect-[4/3] overflow-hidden rounded-lg bg-slate-100">
                <Image
                  src={product.images[0] || "/images/product-placeholder.svg"}
                  alt={product.name}
                  width={400}
                  height={300}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h2 className="mt-3 font-semibold text-slate-900 group-hover:text-blue-600">
                {product.name}
              </h2>
              <p className="mt-1 text-sm text-slate-500">{product.brand}</p>
            </Link>
            <div className="mt-3 flex items-center justify-between gap-2 pt-2">
              <p className="text-base font-bold text-slate-900">
                ${product.price.toFixed(2)}
              </p>
              <QuickAddToCartButton product={product} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
