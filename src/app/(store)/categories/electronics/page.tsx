import Image from "next/image";
import Link from "next/link";
import { QuickAddToCartButton } from "@/components/QuickAddToCartButton";
import { fetchProductsFromApi } from "@/lib/api/express";

export default async function ElectronicsCategoryPage() {
  const { products } = await fetchProductsFromApi({
    category: "electronics",
    limit: 6,
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <Link href="/categories" className="hover:text-blue-600">
          Categories
        </Link>
        <span>/</span>
        <span className="font-medium text-slate-900">Electronics</span>
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="grid grid-cols-1 items-center gap-6 p-6 md:grid-cols-2">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Electronics</h1>
            <p className="mt-2 text-slate-600">
              Browse phones, laptops, cameras, and audio devices.
            </p>
            <Link
              href="/categories/electronics/mobile"
              className="mt-4 inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Go to Mobile Subcategory &rarr;
            </Link>
          </div>
          <div className="overflow-hidden rounded-xl bg-slate-100">
            <Image
              src="/images/categories/electronics.jpg"
              alt="Electronics category"
              width={480}
              height={260}
              className="h-56 w-full object-cover"
              priority
            />
          </div>
        </div>
      </div>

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
              <p className="mt-3 text-xs font-medium uppercase text-blue-600">
                {product.subcategory}
              </p>
              <h2 className="mt-1 font-semibold text-slate-900 group-hover:text-blue-600">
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
