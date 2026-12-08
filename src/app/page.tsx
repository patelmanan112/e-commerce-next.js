import Image from "next/image";
import Link from "next/link";
import { QuickAddToCartButton } from "@/components/QuickAddToCartButton";
import { fetchProductsFromApi } from "@/lib/api/express";

export const revalidate = 60;

const categoryShowcase = [
  {
    name: "Electronics",
    href: "/categories/electronics",
    image: "/images/categories/electronics.jpg",
    tagline: "Smartphones, ultrabooks, audio & cameras",
  },
  {
    name: "Clothing",
    href: "/products?category=clothing",
    image: "/images/categories/clothing.jpg",
    tagline: "Tees, windbreakers, denim & running shoes",
  },
  {
    name: "Home & Living",
    href: "/products?category=home",
    image: "/images/categories/home.jpg",
    tagline: "Desk lamps, coffee makers, chairs & decor",
  },
  {
    name: "Sports & Outdoor",
    href: "/products?category=sports",
    image: "/images/categories/sports.webp",
    tagline: "Fitness gear, backpacks, cycling & yoga",
  },
];

const storeHighlights = [
  {
    title: "Curated Global Catalog",
    description: "Explore 6,050+ products across four core lifestyle departments.",
    icon: "/globe.svg",
  },
  {
    title: "Fast Modern Storefront",
    description: "Server-rendered browsing with responsive client-side filtering.",
    icon: "/window.svg",
  },
  {
    title: "Clear Specs & Tracking",
    description: "Detailed variant SKUs, stock availability, and order records.",
    icon: "/file.svg",
  },
];

export default async function HomePage() {
  const storeName = process.env.NEXT_PUBLIC_STORE_NAME || "NextMart";
  const { products: featured } = await fetchProductsFromApi({ limit: 4, page: 1 });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* Hero Section */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-blue-50 via-white to-sky-50 p-6 sm:p-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            <Image
              src="/images/logo.svg"
              alt={`${storeName} logo`}
              width={180}
              height={48}
              className="h-11 w-auto"
              priority
            />
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Welcome to {storeName}
            </h1>
            <p className="text-base text-slate-600 sm:text-lg">
              Your everyday online marketplace for reliable electronics, modern
              apparel, home essentials, and outdoor sports gear.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/products"
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
              >
                Shop Products
              </Link>
              <Link
                href="/categories"
                className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Browse Categories
              </Link>
              <Link
                href="/store"
                className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Explore Store
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm">
            <Image
              src="/images/hero-banner.webp"
              alt={`${storeName} curated product collection`}
              width={560}
              height={380}
              className="h-72 w-full object-cover sm:h-80"
              priority
            />
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="mt-12">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Shop by Category</h2>
            <p className="mt-1 text-sm text-slate-600">
              Jump straight into electronics, apparel, home essentials, or sports gear.
            </p>
          </div>
          <Link href="/categories" className="text-sm font-medium text-blue-600 hover:underline">
            All categories &rarr;
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categoryShowcase.map((cat) => (
            <Link
              key={cat.name}
              href={cat.href}
              className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-blue-300 hover:shadow-md"
            >
              <div className="aspect-[16/9] overflow-hidden bg-slate-100">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  width={480}
                  height={260}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-slate-900 group-hover:text-blue-600">
                  {cat.name}
                </h3>
                <p className="mt-1 text-xs text-slate-500">{cat.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="mt-12">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900">Featured Products</h2>
          <Link href="/products" className="text-sm font-medium text-blue-600 hover:underline">
            View all products &rarr;
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <div
              key={product.id}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition hover:border-blue-300 hover:shadow-md"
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
                <div className="mt-3 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium uppercase tracking-wide text-blue-600">
                      {product.category}
                    </span>
                    <span className="font-medium text-amber-600">
                      &#9733; {product.rating.toFixed(1)}
                    </span>
                  </div>
                  <h3 className="font-semibold text-slate-900 group-hover:text-blue-600">
                    {product.name}
                  </h3>
                  <p className="text-sm text-slate-500">{product.brand}</p>
                </div>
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
      </section>

      {/* Store Highlights */}
      <section className="mt-12 grid grid-cols-1 gap-5 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:grid-cols-3">
        {storeHighlights.map((item) => (
          <div key={item.title} className="flex items-start gap-3.5 rounded-xl bg-white p-4 shadow-xs">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50">
              <Image src={item.icon} alt="" width={20} height={20} className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-1 text-xs text-slate-600">{item.description}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
