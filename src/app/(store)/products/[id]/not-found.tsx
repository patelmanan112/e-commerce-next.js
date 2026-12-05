import Link from "next/link";

export default function ProductNotFound() {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-10 text-center">
      <h1 className="text-2xl font-bold text-slate-900">Product Not Found</h1>
      <p className="mt-2 text-sm text-slate-600">
        The product you requested does not exist or is no longer available.
      </p>
      <Link
        href="/products"
        className="mt-5 inline-block rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
      >
        Browse Available Products
      </Link>
    </div>
  );
}
