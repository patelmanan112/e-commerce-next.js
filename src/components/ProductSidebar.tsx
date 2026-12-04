import Link from "next/link";

const categories = [
  { label: "All Products", href: "/products" },
  { label: "Electronics", href: "/products?category=electronics" },
  { label: "Clothing", href: "/products?category=clothing" },
  { label: "Home", href: "/products?category=home" },
  { label: "Sports", href: "/products?category=sports" },
];

const subcategories = [
  { label: "Mobile", href: "/products?category=electronics&subcategory=mobile" },
  { label: "Laptops", href: "/products?category=electronics&subcategory=laptops" },
  { label: "Audio", href: "/products?category=electronics&subcategory=audio" },
  { label: "Shirts", href: "/products?category=clothing&subcategory=shirts" },
  { label: "Shoes", href: "/products?category=clothing&subcategory=shoes" },
  { label: "Furniture", href: "/products?category=home&subcategory=furniture" },
  { label: "Fitness", href: "/products?category=sports&subcategory=fitness" },
];

const brands = ["ApexTech", "VoltCore", "UrbanThread", "HearthHome", "PeakPulse"];

export function ProductSidebar() {
  return (
    <aside className="w-full shrink-0 space-y-6 rounded-xl border border-slate-200 bg-slate-50 p-5 lg:w-64">
      <div>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Categories
        </h2>
        <ul className="mt-2 space-y-1">
          {categories.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block rounded-md px-2.5 py-1.5 text-sm text-slate-700 hover:bg-white hover:text-blue-600"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Subcategories
        </h2>
        <ul className="mt-2 space-y-1">
          {subcategories.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block rounded-md px-2.5 py-1.5 text-sm text-slate-700 hover:bg-white hover:text-blue-600"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Popular Brands
        </h2>
        <ul className="mt-2 space-y-1">
          {brands.map((brand) => (
            <li key={brand}>
              <Link
                href={`/products?search=${encodeURIComponent(brand)}`}
                className="block rounded-md px-2.5 py-1.5 text-sm text-slate-700 hover:bg-white hover:text-blue-600"
              >
                {brand}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
