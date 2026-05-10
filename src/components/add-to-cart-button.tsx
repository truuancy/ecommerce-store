"use client";

import { useState } from "react";
import { useCart } from "@/context/cart-context";
import type { Product } from "@/lib/products";

export default function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function handleClick() {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <button
      onClick={handleClick}
      className="w-full rounded-full bg-zinc-900 px-8 py-4 text-base font-medium text-white transition-colors hover:bg-zinc-700 disabled:bg-zinc-400"
      disabled={added}
    >
      {added ? "Added!" : "Add to Cart"}
    </button>
  );
}
