import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { LoginForm } from "@/components/LoginForm";

export default async function LoginPage() {
  const session = await auth();
  if (session?.user) {
    redirect("/dashboard");
  }

  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:px-6">
      <h1 className="text-center text-3xl font-bold text-slate-900">Sign In</h1>
      <p className="mt-2 text-center text-sm text-slate-600">
        Access your dashboard, orders, and account settings.
      </p>
      <div className="mt-6">
        <LoginForm />
      </div>
    </div>
  );
}
