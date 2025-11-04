"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useCart } from "../../context/CartContext";

export default function SuccessPage() {
  const { cart, clearCart } = useCart();

  // Optional auto-clear cart + redirect after 8 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      clearCart();
    }, 8000);
    return () => clearTimeout(timer);
  }, [clearCart]);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );
  const shipping = subtotal > 0 ? 50 : 0;
  const vat = subtotal * 0.2;
  const grandTotal = subtotal + shipping + vat;

  return (
    <div className="max-w-3xl mx-auto px-4 py-16 text-center">
      <div className="bg-white shadow-lg rounded-lg p-8">
        <h1 className="text-3xl font-bold text-green-600 mb-4">
          ✅ Order Successful!
        </h1>
        <p className="text-gray-600 mb-6">
          Thank you for your purchase. Your order has been placed successfully.
          <br />
          You’ll receive an email confirmation shortly.
        </p>

        {cart.length > 0 && (
          <div className="border rounded-lg p-6 mb-6 text-left bg-gray-50">
            <h2 className="text-lg font-semibold mb-3">Order Summary</h2>
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between border-b py-2 last:border-b-0"
              >
                <span>
                  {item.name} <span className="text-gray-400">x{item.quantity}</span>
                </span>
                <span>${(item.price * (item.quantity || 1)).toFixed(2)}</span>
              </div>
            ))}
            <div className="mt-4 border-t pt-3 text-gray-700 space-y-1">
              <p className="flex justify-between">
                <span>Subtotal:</span> <span>${subtotal.toFixed(2)}</span>
              </p>
              <p className="flex justify-between">
                <span>Shipping:</span> <span>${shipping.toFixed(2)}</span>
              </p>
              <p className="flex justify-between">
                <span>VAT (20%):</span> <span>${vat.toFixed(2)}</span>
              </p>
              <p className="flex justify-between font-bold text-lg border-t pt-3">
                <span>Grand Total:</span>{" "}
                <span>${grandTotal.toFixed(2)}</span>
              </p>
            </div>
          </div>
        )}

        <Link
          href="/"
          className="inline-block bg-black text-white px-6 py-3 rounded-md hover:bg-gray-800 transition"
        >
          Continue Shopping
        </Link>
      </div>

      <p className="text-gray-400 text-sm mt-6">
        You’ll be redirected to the homepage shortly...
      </p>
    </div>
  );
}
