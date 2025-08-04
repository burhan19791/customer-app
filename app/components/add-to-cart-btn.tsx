"use client";

import { addToCart } from "@/services/cart-services";

export default function AddToCartButton({ productId }: { productId: number }) {
  const handleAddToCart = async () => {
    try {
      await addToCart({ product_id: productId, quantity: 1 });
      console.log("Added to cart");
    } catch (err) {
      console.error("Failed to add to cart", err);
    }
  };

  return (
    <button
      onClick={handleAddToCart}
      className="mt-4 w-full sm:w-auto bg-black hover:bg-gray-800 text-white px-8 py-3 rounded-lg transition-all text-base font-medium"
    >
      Add to Cart
    </button>
  );
}
