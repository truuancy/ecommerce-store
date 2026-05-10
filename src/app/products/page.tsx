import { Suspense } from "react";
import { products } from "@/lib/products";
import CategoryFilter from "@/components/category-filter";
import FilteredProductGrid from "@/components/filtered-product-grid";

export const metadata = {
  title: "Products — STORE",
  description: "Browse our full collection of products.",
};

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900">
          All Products
        </h1>
        <p className="mt-2 text-zinc-500">
          Browse our collection of {products.length} products
        </p>
      </div>

      <Suspense>
        <div className="mb-8">
          <CategoryFilter />
        </div>
        <FilteredProductGrid />
      </Suspense>
    </div>
  );
}
