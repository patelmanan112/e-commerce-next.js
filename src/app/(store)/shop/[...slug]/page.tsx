import Link from "next/link";

export default async function ShopCatchAllPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold text-slate-900">Shop Catch-All Route</h1>
      <p className="mt-2 text-slate-600">
        Matched URL path: <code className="rounded bg-slate-100 px-2 py-0.5">/shop/{slug.join("/")}</code>
      </p>

      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          Matched Segments ({slug.length})
        </h2>
        <ul className="mt-3 space-y-2">
          {slug.map((segment, index) => (
            <li
              key={`${segment}-${index}`}
              className="flex items-center justify-between rounded-lg bg-slate-50 px-4 py-2 text-sm"
            >
              <span className="font-medium text-slate-800">Segment {index + 1}</span>
              <code className="text-blue-600">{segment}</code>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <Link href="/shop/electronics" className="text-blue-600 hover:underline">
          /shop/electronics
        </Link>
        <Link href="/shop/electronics/mobile" className="text-blue-600 hover:underline">
          /shop/electronics/mobile
        </Link>
        <Link href="/shop/electronics/mobile/android" className="text-blue-600 hover:underline">
          /shop/electronics/mobile/android
        </Link>
      </div>
    </div>
  );
}
