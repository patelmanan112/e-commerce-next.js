import { cookies, headers } from "next/headers";
import Link from "next/link";
import { auth } from "@/auth";

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const headerList = await headers();
  const cookieStore = await cookies();
  const session = await auth();

  const userAgent = headerList.get("user-agent") || "Unknown";
  const renderedAt = new Date().toISOString();
  const cookieCount = cookieStore.getAll().length;

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold text-slate-900">Account Overview</h1>
      <p className="text-sm text-slate-600">
        This page uses Dynamic Rendering with request-specific APIs (
        <code className="rounded bg-slate-100 px-1.5 py-0.5">headers()</code> and{" "}
        <code className="rounded bg-slate-100 px-1.5 py-0.5">cookies()</code>).
      </p>

      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3 text-sm">
        <p>
          <span className="font-semibold text-slate-700">Rendered At:</span>{" "}
          <span className="font-mono text-slate-900">{renderedAt}</span>
        </p>
        <p>
          <span className="font-semibold text-slate-700">Request Cookies:</span>{" "}
          <span>{cookieCount}</span>
        </p>
        <p className="truncate">
          <span className="font-semibold text-slate-700">User-Agent:</span>{" "}
          <span className="text-slate-600">{userAgent}</span>
        </p>
      </div>

      {session?.user ? (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 space-y-2 text-sm">
          <p className="font-semibold text-emerald-900">Signed in as {session.user.name}</p>
          <p className="text-emerald-800">Email: {session.user.email}</p>
          <p className="text-emerald-800">Role: {session.user.role}</p>
          <Link href="/dashboard" className="inline-block pt-2 font-semibold text-blue-700 hover:underline">
            Go to Dashboard &rarr;
          </Link>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-sm">
          <p className="text-slate-700">You are currently browsing as a guest.</p>
          <Link href="/login" className="mt-2 inline-block font-semibold text-blue-600 hover:underline">
            Sign in to your account &rarr;
          </Link>
        </div>
      )}
    </div>
  );
}
