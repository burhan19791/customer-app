"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "@/services/product-services";
import Image from "next/image";
import { ShoppingCart } from "lucide-react";
import { Product } from "@/types/types";
import Navbar from "./components/navbar";
import { Button } from "flowbite-react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { addToCart } from "@/services/cart-services";

export default function HomePage() {
  const [savedIds, setSavedIds] = useState<Set<number>>(new Set());
  const router = useRouter();

  const {
    data: products,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  const toggleSaved = (id: number) => {
    setSavedIds((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  if (isLoading) return <div className="text-center mt-10">Loading...</div>;
  if (error)
    return (
      <div className="text-center mt-10 text-red-500">
        Failed to load products
      </div>
    );

  return (
    <>
      <Navbar />
      <div className="mx-auto px-8 md:px-16 lg:px-20 mt-6">
        <h2 className="text-2xl font-bold mb-6">Our Products</h2>
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {products!.map((product: Product) => {
            const handleAddToCart = async (e: React.MouseEvent) => {
              e.stopPropagation();
              try {
                await addToCart({ product_id: product.id, quantity: 1 });
                console.log("Added to cart!");
                // Optionally: show a toast or update a cart badge
              } catch (err) {
                console.error("Failed to add to cart", err);
              }
            };

            const isSaved = savedIds.has(product.id);

            return (
              <div
                key={product.id}
                onClick={() => router.push(`/product-view/${product.id}`)}
                className="bg-white rounded-2xl shadow hover:shadow-lg transition duration-300 p-4 flex flex-col justify-between h-full cursor-pointer"
              >
                {/* Product Image */}
                <div className="relative w-full h-52 rounded-xl overflow-hidden mb-4">
                  <div
                    onClick={(e) => {
                      e.stopPropagation(); // Prevent triggering card click when toggling favorite
                      toggleSaved(product.id);
                    }}
                    className="absolute top-0 right-0 bg-black rounded-full h-7 w-7 z-50 flex justify-center items-center cursor-pointer"
                  >
                    {isSaved ? (
                      <FaHeart className="text-white text-sm" />
                    ) : (
                      <FaRegHeart className="text-white text-sm" />
                    )}
                  </div>
                  {product.image && (
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      className="object-contain"
                    />
                  )}
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-gray-900 mb-1 line-clamp-1">
                  {product.title}
                </h3>

                {/* Description (clamped) */}
                <p className="text-sm text-gray-500 mb-2 line-clamp-2">
                  {product.description}
                </p>

                {/* Rating */}
                <div className="text-yellow-500 mb-4 text-sm">
                  {"★".repeat(Math.round(product.rating || 4)) +
                    "☆".repeat(5 - Math.round(product.rating || 4))}
                </div>

                {/* Buttons and price container at the bottom */}
                <div className="flex items-center justify-between mt-auto">
                  <Button
                    onClick={handleAddToCart}
                    size="xs"
                    className="bg-black text-white font-bold rounded-full cursor-pointer focus:ring-transparent hover:bg-gray-800 transition"
                  >
                    Add to Cart
                  </Button>
                  <div className="text-sm font-bold">{"$" + product.price}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
