import Link from "next/link";

export function Footer() {
  const storeName = process.env.NEXT_PUBLIC_STORE_NAME || "NextMart";
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-50 text-slate-600">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="text-base font-semibold text-slate-900">{storeName}</p>
          <p className="mt-1 text-sm">
            Quality electronics, apparel, home essentials, and sports gear.
          </p>
        </div>

        <div className="flex flex-wrap gap-5 text-sm">
          <Link href="/products" className="hover:text-blue-600">
            Products
          </Link>
          <Link href="/categories" className="hover:text-blue-600">
            Categories
          </Link>
          <Link href="/about" className="hover:text-blue-600">
            About
          </Link>
          <Link href="/contact" className="hover:text-blue-600">
            Contact
          </Link>
          <Link href="/terms" className="hover:text-blue-600">
            Terms
          </Link>
        </div>

        <p className="text-xs text-slate-500">
          &copy; {year} {storeName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
