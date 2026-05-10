"use client";

import { useSearchParams } from "next/navigation";
import { products } from "@/lib/products";
import ProductGrid from "@/components/product-grid";

export default function FilteredProductGrid() {
  const searchParams = useSearchParams();
  const category = searchParams.get("category") || "All";

  const filtered =
    category === "All"
      ? products
      : products.filter((p) => p.category === category);

  return <ProductGrid products={filtered} />;
}
