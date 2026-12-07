export default function TermsPage() {
  const storeName = process.env.NEXT_PUBLIC_STORE_NAME || "NextMart";

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold text-slate-900">Terms &amp; Conditions</h1>
      <p className="text-slate-600">
        Welcome to {storeName}. By browsing or placing orders on this website, you
        agree to the following practice store terms.
      </p>
      <section className="space-y-2 rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-slate-900">1. Orders &amp; Pricing</h2>
        <p className="text-sm text-slate-600">
          All product prices and inventory levels displayed on {storeName} are for
          practice and demonstration purposes.
        </p>
      </section>
      <section className="space-y-2 rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-slate-900">2. Privacy &amp; Accounts</h2>
        <p className="text-sm text-slate-600">
          Account credentials are stored securely with hashed passwords and role-based
          access control.
        </p>
      </section>
    </div>
  );
}
