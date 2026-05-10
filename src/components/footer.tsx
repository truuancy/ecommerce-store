import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div>
            <h3 className="text-sm font-semibold text-zinc-900">Shop</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  href="/products"
                  className="text-sm text-zinc-600 hover:text-zinc-900"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=Electronics"
                  className="text-sm text-zinc-600 hover:text-zinc-900"
                >
                  Electronics
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=Clothing"
                  className="text-sm text-zinc-600 hover:text-zinc-900"
                >
                  Clothing
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-zinc-900">Company</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <span className="text-sm text-zinc-600">About Us</span>
              </li>
              <li>
                <span className="text-sm text-zinc-600">Contact</span>
              </li>
              <li>
                <span className="text-sm text-zinc-600">Careers</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-zinc-900">Support</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <span className="text-sm text-zinc-600">FAQ</span>
              </li>
              <li>
                <span className="text-sm text-zinc-600">Shipping</span>
              </li>
              <li>
                <span className="text-sm text-zinc-600">Returns</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-zinc-200 pt-8 text-center">
          <p className="text-sm text-zinc-500">
            &copy; {new Date().getFullYear()} STORE. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
