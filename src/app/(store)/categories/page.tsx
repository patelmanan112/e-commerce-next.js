import Image from "next/image";
import Link from "next/link";

const categories = [
  {
    name: "Electronics",
    href: "/categories/electronics",
    description: "Smartphones, ultrabooks, audio gear, and cameras.",
    image: "/images/categories/electronics.jpg",
  },
  {
    name: "Clothing",
    href: "/products?category=clothing",
    description: "Tees, windbreakers, running shoes, and denim.",
    image: "/images/categories/clothing.jpg",
  },
  {
    name: "Home",
    href: "/products?category=home",
    description: "Desk lamps, coffee makers, furniture, and decor.",
    image: "/images/categories/home.jpg",
  },
  {
    name: "Sports",
    href: "/products?category=sports",
    description: "Fitness sets, hiking backpacks, and yoga essentials.",
    image: "/images/categories/sports.webp",
  },
];

export default function CategoriesPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold text-slate-900">Categories</h1>
      <p className="mt-2 text-slate-600">
        Explore product categories or jump into nested Electronics subcategories.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {categories.map((cat) => (
          <Link
            key={cat.name}
            href={cat.href}
            className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-blue-400 hover:shadow-md"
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
            <div className="p-5">
              <h2 className="text-xl font-semibold text-slate-900 group-hover:text-blue-600">
                {cat.name}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">{cat.description}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5">
        <p className="text-sm font-medium text-slate-700">Nested &amp; Catch-All Route Examples:</p>
        <div className="mt-2 flex flex-wrap gap-3 text-sm">
          <Link href="/categories/electronics" className="text-blue-600 hover:underline">
            /categories/electronics
          </Link>
          <Link href="/categories/electronics/mobile" className="text-blue-600 hover:underline">
            /categories/electronics/mobile
          </Link>
          <Link href="/shop/electronics/mobile/android" className="text-blue-600 hover:underline">
            /shop/electronics/mobile/android
          </Link>
          <Link href="/store" className="text-blue-600 hover:underline">
            /store
          </Link>
          <Link href="/store/electronics/mobile" className="text-blue-600 hover:underline">
            /store/electronics/mobile
          </Link>
        </div>
      </div>
    </div>
  );
}
