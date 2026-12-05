import Link from "next/link";

export default async function StoreOptionalCatchAllPage({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;
  const hasSegments = Array.isArray(slug) && slug.length > 0;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold text-slate-900">Store Optional Catch-All Route</h1>

      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-6">
        <p className="text-sm font-medium text-slate-700">
          Additional URL segments provided:{" "}
          <span className={hasSegments ? "text-emerald-600 font-semibold" : "text-amber-600 font-semibold"}>
            {hasSegments ? "Yes" : "No (root /store)"}
          </span>
        </p>

        {hasSegments ? (
          <ul className="mt-4 space-y-2">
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
        ) : (
          <p className="mt-3 text-sm text-slate-600">
            You are viewing the base <code className="rounded bg-slate-100 px-1.5 py-0.5">/store</code> route with no extra segments.
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <Link href="/store" className="text-blue-600 hover:underline">
          /store
        </Link>
        <Link href="/store/electronics" className="text-blue-600 hover:underline">
          /store/electronics
        </Link>
        <Link href="/store/electronics/mobile" className="text-blue-600 hover:underline">
          /store/electronics/mobile
        </Link>
      </div>
    </div>
  );
}
