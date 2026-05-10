"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/cart-context";

export default function CartContents() {
  const { items, removeItem, updateQuantity, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="py-16 text-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="64"
          height="64"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="mx-auto text-zinc-300"
        >
          <circle cx="8" cy="21" r="1" />
          <circle cx="19" cy="21" r="1" />
          <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
        </svg>
        <h2 className="mt-4 text-xl font-semibold text-zinc-900">
          Your cart is empty
        </h2>
        <p className="mt-2 text-zinc-500">
          Looks like you haven&apos;t added anything yet.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-block rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <div className="divide-y divide-zinc-200 rounded-lg border border-zinc-200">
          {items.map((item) => (
            <div key={item.product.id} className="flex gap-4 p-4">
              <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-zinc-100">
                <Image
                  src={item.product.image}
                  alt={item.product.name}
                  width={96}
                  height={96}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col">
                <div className="flex justify-between">
                  <Link
                    href={`/products/${item.product.slug}`}
                    className="font-medium text-zinc-900 hover:text-zinc-600"
                  >
                    {item.product.name}
                  </Link>
                  <span className="font-medium text-zinc-900">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
                <p className="mt-1 text-sm text-zinc-500">
                  ${item.product.price.toFixed(2)} each
                </p>
                <div className="mt-auto flex items-center justify-between pt-2">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity - 1)
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-300 text-zinc-600 transition-colors hover:bg-zinc-100"
                    >
                      -
                    </button>
                    <span className="w-8 text-center text-sm font-medium">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity + 1)
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-300 text-zinc-600 transition-colors hover:bg-zinc-100"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(item.product.id)}
                    className="text-sm text-red-500 hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-6 h-fit">
        <h2 className="text-lg font-semibold text-zinc-900">Order Summary</h2>
        <div className="mt-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-zinc-600">Subtotal</span>
            <span className="text-zinc-900">${totalPrice.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-zinc-600">Shipping</span>
            <span className="text-zinc-900">Free</span>
          </div>
          <div className="border-t border-zinc-200 pt-2">
            <div className="flex justify-between">
              <span className="font-semibold text-zinc-900">Total</span>
              <span className="font-semibold text-zinc-900">
                ${totalPrice.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
        <Link
          href="/checkout"
          className="mt-6 block w-full rounded-full bg-zinc-900 py-3 text-center text-sm font-medium text-white transition-colors hover:bg-zinc-700"
        >
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
}
