import Image from "next/image";
import Link from "next/link";
import { QuickAddToCartButton } from "@/components/QuickAddToCartButton";
import { fetchProductsFromApi } from "@/lib/api/express";

export async function SlowTopRatedSection() {
  // Simulated slower data fetch to demonstrate React Suspense fallback UI
  await new Promise((resolve) => setTimeout(resolve, 400));
  const { products } = await fetchProductsFromApi({ sort: "rating", limit: 3, page: 1 });

  return (
    <section className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-5">
      <h2 className="text-lg font-bold text-slate-900">Top-Rated Picks</h2>
      <p className="mt-1 text-xs text-slate-500">
        Streamed via React Suspense from the product catalog.
      </p>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {products.map((item) => (
          <div
            key={item.id}
            className="group flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-4 transition hover:border-blue-400 hover:shadow-sm"
          >
            <Link href={`/products/${item.id}`} className="block">
              <div className="aspect-[4/3] overflow-hidden rounded-md bg-slate-100">
                <Image
                  src={item.images[0] || "/images/product-placeholder.svg"}
                  alt={item.name}
                  width={400}
                  height={300}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <p className="mt-3 text-xs font-medium text-amber-600">
                &#9733; {item.rating.toFixed(1)} &middot; {item.brand}
              </p>
              <h3 className="mt-1 font-semibold text-slate-900 group-hover:text-blue-600">
                {item.name}
              </h3>
            </Link>
            <div className="mt-3 flex items-center justify-between gap-2 pt-2">
              <p className="text-sm font-bold text-slate-800">
                ${item.price.toFixed(2)}
              </p>
              <QuickAddToCartButton product={item} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
