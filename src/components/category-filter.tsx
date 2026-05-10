"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { categories } from "@/lib/products";

export default function CategoryFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") || "All";

  function handleCategoryChange(category: string) {
    if (category === "All") {
      router.push("/products");
    } else {
      router.push(`/products?category=${encodeURIComponent(category)}`);
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => handleCategoryChange(category)}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            activeCategory === category
              ? "bg-zinc-900 text-white"
              : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
