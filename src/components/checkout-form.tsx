"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/cart-context";

const MAX_FIELD_LENGTH = 200;

function sanitizeInput(value: string): string {
  return value.replace(/[<>]/g, "");
}

export default function CheckoutForm() {
  const { items, totalPrice, clearCart } = useCart();
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (items.length === 0 && !submitted) {
    return (
      <div className="py-16 text-center">
        <h2 className="text-xl font-semibold text-zinc-900">
          Your cart is empty
        </h2>
        <p className="mt-2 text-zinc-500">Add some items before checking out.</p>
        <Link
          href="/products"
          className="mt-6 inline-block rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="py-16 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-green-600"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h2 className="mt-4 text-2xl font-semibold text-zinc-900">
          Order Confirmed!
        </h2>
        <p className="mt-2 text-zinc-500">
          Thank you for your purchase. Your order has been placed.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const email = sanitizeInput(String(formData.get("email") || ""));
    const firstName = sanitizeInput(String(formData.get("firstName") || ""));
    const lastName = sanitizeInput(String(formData.get("lastName") || ""));
    const address = sanitizeInput(String(formData.get("address") || ""));
    const city = sanitizeInput(String(formData.get("city") || ""));
    const state = sanitizeInput(String(formData.get("state") || ""));
    const zip = sanitizeInput(String(formData.get("zip") || ""));

    if (
      !email ||
      !firstName ||
      !lastName ||
      !address ||
      !city ||
      !state ||
      !zip
    ) {
      setIsSubmitting(false);
      return;
    }

    if (
      email.length > MAX_FIELD_LENGTH ||
      firstName.length > MAX_FIELD_LENGTH ||
      lastName.length > MAX_FIELD_LENGTH ||
      address.length > MAX_FIELD_LENGTH
    ) {
      setIsSubmitting(false);
      return;
    }

    clearCart();
    setSubmitted(true);
  }

  const inputClasses =
    "mt-1 block w-full rounded-lg border border-zinc-300 px-3 py-2 text-zinc-900 placeholder-zinc-400 focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 focus:outline-none";

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <form onSubmit={handleSubmit} className="space-y-6" autoComplete="on">
        <div>
          <h2 className="text-lg font-semibold text-zinc-900">
            Contact Information
          </h2>
          <div className="mt-4 space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-zinc-700"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                maxLength={MAX_FIELD_LENGTH}
                autoComplete="email"
                className={inputClasses}
                placeholder="you@example.com"
              />
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-zinc-900">
            Shipping Address
          </h2>
          <div className="mt-4 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="firstName"
                  className="block text-sm font-medium text-zinc-700"
                >
                  First Name
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  required
                  maxLength={100}
                  autoComplete="given-name"
                  className={inputClasses}
                />
              </div>
              <div>
                <label
                  htmlFor="lastName"
                  className="block text-sm font-medium text-zinc-700"
                >
                  Last Name
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  required
                  maxLength={100}
                  autoComplete="family-name"
                  className={inputClasses}
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="address"
                className="block text-sm font-medium text-zinc-700"
              >
                Address
              </label>
              <input
                type="text"
                id="address"
                name="address"
                required
                maxLength={MAX_FIELD_LENGTH}
                autoComplete="street-address"
                className={inputClasses}
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="city"
                  className="block text-sm font-medium text-zinc-700"
                >
                  City
                </label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  required
                  maxLength={100}
                  autoComplete="address-level2"
                  className={inputClasses}
                />
              </div>
              <div>
                <label
                  htmlFor="state"
                  className="block text-sm font-medium text-zinc-700"
                >
                  State
                </label>
                <input
                  type="text"
                  id="state"
                  name="state"
                  required
                  maxLength={50}
                  autoComplete="address-level1"
                  className={inputClasses}
                />
              </div>
              <div>
                <label
                  htmlFor="zip"
                  className="block text-sm font-medium text-zinc-700"
                >
                  ZIP
                </label>
                <input
                  type="text"
                  id="zip"
                  name="zip"
                  required
                  maxLength={10}
                  pattern="[0-9A-Za-z\s\-]{3,10}"
                  title="Enter a valid postal code"
                  autoComplete="postal-code"
                  className={inputClasses}
                />
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-zinc-900">
            Payment Details
          </h2>
          <p className="mt-1 text-xs text-zinc-400">
            Demo only — no real payment is processed.
          </p>
          <div className="mt-4 space-y-4">
            <div>
              <label
                htmlFor="cardNumber"
                className="block text-sm font-medium text-zinc-700"
              >
                Card Number
              </label>
              <input
                type="text"
                id="cardNumber"
                name="cardNumber"
                required
                inputMode="numeric"
                pattern="[0-9\s]{13,19}"
                maxLength={19}
                title="Enter a valid card number (13-19 digits)"
                placeholder="1234 5678 9012 3456"
                autoComplete="cc-number"
                className={inputClasses}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="expiry"
                  className="block text-sm font-medium text-zinc-700"
                >
                  Expiry Date
                </label>
                <input
                  type="text"
                  id="expiry"
                  name="expiry"
                  required
                  pattern="(0[1-9]|1[0-2])\/[0-9]{2}"
                  maxLength={5}
                  title="Enter expiry as MM/YY"
                  placeholder="MM/YY"
                  autoComplete="cc-exp"
                  className={inputClasses}
                />
              </div>
              <div>
                <label
                  htmlFor="cvc"
                  className="block text-sm font-medium text-zinc-700"
                >
                  CVC
                </label>
                <input
                  type="password"
                  id="cvc"
                  name="cvc"
                  required
                  inputMode="numeric"
                  pattern="[0-9]{3,4}"
                  maxLength={4}
                  title="Enter 3 or 4 digit security code"
                  placeholder="***"
                  autoComplete="cc-csc"
                  className={inputClasses}
                />
              </div>
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-full bg-zinc-900 py-4 text-base font-medium text-white transition-colors hover:bg-zinc-700 disabled:bg-zinc-400 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Processing..." : `Place Order — $${totalPrice.toFixed(2)}`}
        </button>
      </form>

      <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-6 h-fit">
        <h2 className="text-lg font-semibold text-zinc-900">Order Summary</h2>
        <div className="mt-4 divide-y divide-zinc-200">
          {items.map((item) => (
            <div key={item.product.id} className="flex items-center gap-4 py-3">
              <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-zinc-100">
                <Image
                  src={item.product.image}
                  alt={item.product.name}
                  width={64}
                  height={64}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-zinc-900">
                  {item.product.name}
                </p>
                <p className="text-sm text-zinc-500">Qty: {item.quantity}</p>
              </div>
              <span className="text-sm font-medium text-zinc-900">
                ${(item.product.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4 border-t border-zinc-200 pt-4">
          <div className="flex justify-between text-sm">
            <span className="text-zinc-600">Subtotal</span>
            <span className="text-zinc-900">${totalPrice.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-zinc-600">Shipping</span>
            <span className="text-zinc-900">Free</span>
          </div>
          <div className="mt-2 flex justify-between border-t border-zinc-200 pt-2">
            <span className="font-semibold text-zinc-900">Total</span>
            <span className="font-semibold text-zinc-900">
              ${totalPrice.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
