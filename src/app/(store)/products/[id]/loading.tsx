export default function ProductDetailLoading() {
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
      <div className="aspect-[4/3] animate-pulse rounded-2xl bg-slate-200" />
      <div className="space-y-4">
        <div className="h-6 w-1/3 animate-pulse rounded bg-slate-200" />
        <div className="h-9 w-3/4 animate-pulse rounded bg-slate-200" />
        <div className="h-24 animate-pulse rounded bg-slate-100" />
        <div className="h-44 animate-pulse rounded bg-slate-100" />
      </div>
    </div>
  );
}
