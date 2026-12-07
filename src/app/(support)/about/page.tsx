import Image from "next/image";
import Link from "next/link";

const techStack = [
  { name: "Next.js App Router", icon: "/next.svg", width: 88, height: 20 },
  { name: "Vercel Ready", icon: "/vercel.svg", width: 88, height: 20 },
  { name: "Global Catalog", icon: "/globe.svg", width: 22, height: 22 },
  { name: "Responsive UI", icon: "/window.svg", width: 22, height: 22 },
  { name: "Typed Data Store", icon: "/file.svg", width: 22, height: 22 },
];

export default function AboutPage() {
  const storeName = process.env.NEXT_PUBLIC_STORE_NAME || "NextMart";

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">About {storeName}</h1>
        <p className="mt-2 text-slate-600">
          {storeName} is a Next.js App Router e-commerce practice application featuring
          a 6,050-product catalog, server and client component composition, ISR/SSG
          rendering, REST API endpoints, Server Actions, and role-based authentication.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
        <Image
          src="/images/about-showcase.webp"
          alt={`${storeName} showroom showcase`}
          width={720}
          height={320}
          className="h-64 w-full object-cover sm:h-72"
          priority
        />
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-slate-900">Built With</h2>
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-5">
          {techStack.map((item) => (
            <div
              key={item.name}
              className="flex flex-col items-center justify-center gap-2 rounded-lg border border-slate-100 bg-slate-50 p-3 text-center"
            >
              <Image
                src={item.icon}
                alt={item.name}
                width={item.width}
                height={item.height}
                className="h-6 w-auto object-contain"
              />
              <span className="text-xs font-medium text-slate-600">{item.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
        <h2 className="text-lg font-semibold text-slate-900">Quick Links</h2>
        <div className="mt-3 flex flex-wrap gap-3">
          <Link href="/products" className="text-sm font-medium text-blue-600 hover:underline">
            Browse Products
          </Link>
          <Link href="/categories" className="text-sm font-medium text-blue-600 hover:underline">
            Explore Categories
          </Link>
          <Link href="/contact" className="text-sm font-medium text-blue-600 hover:underline">
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
}
