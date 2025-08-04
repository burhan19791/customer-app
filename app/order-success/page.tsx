// app/checkout-success/page.tsx

import Link from "next/link";

export default function CheckoutSuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-black px-4">
      <div className="bg-white dark:bg-neutral-900 shadow-md rounded-xl p-8 max-w-md text-center">
        <h1 className="text-3xl font-bold text-green-600 mb-4">
          Order Placed!
        </h1>
        <p className="text-gray-700 dark:text-gray-300 mb-6">
          Thank you for your purchase. Your order has been placed successfully.
        </p>
        <Link
          href="/"
          className="inline-block mt-4 px-6 py-2 bg-black text-white rounded hover:bg-gray-800"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
