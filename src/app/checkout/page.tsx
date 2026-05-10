import CheckoutForm from "@/components/checkout-form";

export const metadata = {
  title: "Checkout — STORE",
  description: "Complete your purchase.",
};

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-bold tracking-tight text-zinc-900">
        Checkout
      </h1>
      <CheckoutForm />
    </div>
  );
}
