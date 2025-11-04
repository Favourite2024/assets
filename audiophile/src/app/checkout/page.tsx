"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation"; // ✅ moved import to the top
import { useCart } from "../../context/CartContext";

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const router = useRouter(); // ✅ define router here

  // Calculate totals
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );
  const shipping = subtotal > 0 ? 50 : 0; // flat shipping cost
  const vat = subtotal * 0.2; // 20% VAT
  const grandTotal = subtotal + shipping + vat;

  // ✅ Place order handler (redirects to success page)
  const handlePlaceOrder = () => {
    clearCart(); // clear the cart before redirect
    router.push("/success"); // go to thank-you page
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-center mb-8">
        Checkout <span className="text-gray-500">🛒</span>
      </h1>

      {cart.length === 0 ? (
        <div className="text-center text-gray-500">
          <p>Your cart is empty.</p>
          <Link
            href="/"
            className="mt-4 inline-block bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
          >
            Back to Shop
          </Link>
        </div>
      ) : (
        <>
          {/* ✅ Cart Item List */}
          <div className="border rounded-lg p-6 mb-6 space-y-4 bg-white shadow-sm">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between border-b pb-3 last:border-b-0"
              >
                <div className="flex items-center gap-4">
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={70}
                      height={70}
                      className="rounded-md object-cover"
                    />
                  ) : (
                    <div className="w-[70px] h-[70px] bg-gray-200 flex items-center justify-center text-xs text-gray-500 rounded-md">
                      No Image
                    </div>
                  )}

                  <div>
                    <h2 className="font-semibold">{item.name}</h2>
                    <p className="text-gray-500 text-sm">${item.price}</p>
                    <p className="text-gray-400 text-xs">
                      Quantity: {item.quantity}
                    </p>
                  </div>
                </div>
                <p className="font-semibold">
                  ${(item.price * (item.quantity || 1)).toFixed(2)}
                </p>
              </div>
            ))}
          </div>

          {/* ✅ Order Summary Box */}
          <div className="border rounded-lg p-6 bg-gray-50 shadow-sm mb-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              Order Summary
            </h2>
            <div className="flex justify-between mb-2 text-gray-700">
              <span>Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-2 text-gray-700">
              <span>Shipping:</span>
              <span>${shipping.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-2 text-gray-700">
              <span>VAT (20%):</span>
              <span>${vat.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold border-t pt-3 mt-3">
              <span>Total:</span>
              <span>${grandTotal.toFixed(2)}</span>
            </div>
          </div>

          {/* ✅ Action Buttons */}
          <button
            onClick={handlePlaceOrder}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-md font-medium transition"
          >
            Place Order
          </button>

          <Link
            href="/cart"
            className="block mt-4 text-center text-gray-500 hover:underline"
          >
            ← Go back to cart
          </Link>
        </>
      )}
    </div>
  );
}
