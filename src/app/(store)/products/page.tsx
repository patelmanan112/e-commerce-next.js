import { Suspense } from "react";
import { redirect } from "next/navigation";
import { ProductCatalogClient } from "@/components/ProductCatalogClient";
import { SlowTopRatedSection } from "@/components/SlowTopRatedSection";
import { fetchProductsFromApi } from "@/lib/api/express";

export const revalidate = 60;

interface ProductsPageProps {
  searchParams: Promise<{
    search?: string;
    page?: string;
    sort?: string;
    category?: string;
    subcategory?: string;
  }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const search = params.search ?? "";
  const sort = params.sort ?? "";
  const category = params.category ?? "";
  const subcategory = params.subcategory ?? "";

  const parsedPage = params.page ? Number.parseInt(params.page, 10) : 1;
  if (params.page && (Number.isNaN(parsedPage) || parsedPage < 1)) {
    redirect("/products?page=1");
  }

  const page = parsedPage;
  const data = await fetchProductsFromApi({
    search,
    sort,
    category,
    subcategory,
    page,
    limit: 12,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Products</h1>
        <p className="mt-1 text-sm text-slate-600">
          Browse our catalog with ISR (60s revalidation) and interactive filtering.
        </p>

        {/* Active Search Parameters Display (Assignment 03) */}
        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
            search: <strong>{search || "none"}</strong>
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
            page: <strong>{page}</strong>
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
            sort: <strong>{sort || "default"}</strong>
          </span>
          {category && (
            <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-700">
              category: <strong>{category}</strong>
            </span>
          )}
          {subcategory && (
            <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-700">
              subcategory: <strong>{subcategory}</strong>
            </span>
          )}
        </div>
      </div>

      <ProductCatalogClient
        initialProducts={data.products}
        initialPagination={data.pagination}
        initialFilters={{ search, category, subcategory, sort, page }}
      />

      <Suspense
        fallback={
          <div className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-500">
            Loading top-rated picks...
          </div>
        }
      >
        <SlowTopRatedSection />
      </Suspense>
    </div>
  );
}
