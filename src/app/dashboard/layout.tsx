import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">User Dashboard</h2>
          <p className="text-xs text-slate-500">
            Signed in as {session.user.email} ({session.user.role})
          </p>
        </div>
        <div className="flex flex-wrap gap-3 text-sm font-medium">
          <Link href="/dashboard" className="text-slate-700 hover:text-blue-600">
            Overview
          </Link>
          <Link href="/dashboard/orders" className="text-slate-700 hover:text-blue-600">
            My Orders
          </Link>
          {session.user.role === "ADMIN" && (
            <Link href="/admin" className="text-indigo-600 hover:underline">
              Admin Panel
            </Link>
          )}
        </div>
      </div>
      {children}
    </div>
  );
}
