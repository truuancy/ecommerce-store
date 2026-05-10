import Link from "next/link";
import { getFeaturedProducts } from "@/lib/products";
import ProductGrid from "@/components/product-grid";

export default function Home() {
  const featured = getFeaturedProducts();

  return (
    <div>
      <section className="relative overflow-hidden bg-zinc-900 text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              New arrivals are here
            </h1>
            <p className="mt-6 text-lg leading-8 text-zinc-300">
              Discover our curated collection of premium products. From
              cutting-edge electronics to timeless fashion, find everything you
              need in one place.
            </p>
            <div className="mt-10 flex gap-4">
              <Link
                href="/products"
                className="rounded-full bg-white px-8 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-100"
              >
                Shop Now
              </Link>
              <Link
                href="/products?category=Electronics"
                className="rounded-full border border-zinc-400 px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Browse Electronics
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-900">
              Featured Products
            </h2>
            <p className="mt-1 text-zinc-500">
              Hand-picked items we think you&apos;ll love
            </p>
          </div>
          <Link
            href="/products"
            className="text-sm font-medium text-zinc-900 hover:text-zinc-600"
          >
            View all &rarr;
          </Link>
        </div>
        <div className="mt-8">
          <ProductGrid products={featured} />
        </div>
      </section>

      <section className="bg-zinc-50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-zinc-900 text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="1" y="3" width="15" height="13" />
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                  <circle cx="5.5" cy="18.5" r="2.5" />
                  <circle cx="18.5" cy="18.5" r="2.5" />
                </svg>
              </div>
              <h3 className="mt-4 text-sm font-semibold text-zinc-900">
                Free Shipping
              </h3>
              <p className="mt-1 text-sm text-zinc-500">
                On all orders, no minimum
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-zinc-900 text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <h3 className="mt-4 text-sm font-semibold text-zinc-900">
                Secure Payments
              </h3>
              <p className="mt-1 text-sm text-zinc-500">
                256-bit SSL encryption
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-zinc-900 text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                  <polyline points="17 6 23 6 23 12" />
                </svg>
              </div>
              <h3 className="mt-4 text-sm font-semibold text-zinc-900">
                30-Day Returns
              </h3>
              <p className="mt-1 text-sm text-zinc-500">
                No questions asked
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
