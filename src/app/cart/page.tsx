import CartContents from "@/components/cart-contents";

export const metadata = {
  title: "Cart — STORE",
  description: "View your shopping cart.",
};

export default function CartPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-bold tracking-tight text-zinc-900">
        Shopping Cart
      </h1>
      <CartContents />
    </div>
  );
}
