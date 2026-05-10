"use client";

import { useSearchParams } from "next/navigation";
import { products, categories } from "@/lib/products";
import ProductGrid from "@/components/product-grid";

export default function FilteredProductGrid() {
  const searchParams = useSearchParams();
  const rawCategory = searchParams.get("category") || "All";

  const category = (categories as readonly string[]).includes(rawCategory)
    ? rawCategory
    : "All";

  const filtered =
    category === "All"
      ? products
      : products.filter((p) => p.category === category);

  return <ProductGrid products={filtered} />;
}
