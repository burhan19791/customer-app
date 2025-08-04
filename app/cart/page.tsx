"use client";

import { useQuery } from "@tanstack/react-query";
import {
  fetchCartItems,
  deleteCartItem,
  updateCartItem,
} from "@/services/cart-services";
import { useState } from "react";
import Image from "next/image";
import { Button } from "flowbite-react";
import { RiDeleteBin6Line } from "react-icons/ri";
import { IoChevronBackOutline } from "react-icons/io5";
import { useRouter } from "next/navigation";
import { CartItem } from "@/types/types";

export default function CartPage() {
  const {
    data: cartItems,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["cart"],
    queryFn: fetchCartItems,
  });

  const router = useRouter();

  const handleRemove = async (id: number) => {
    await deleteCartItem(id);
    refetch();
  };

  const handleQuantityChange = async (id: number, newQty: number) => {
    if (newQty < 1) return;
    await updateCartItem({ id, quantity: newQty });
    refetch();
  };

  const subtotal =
    cartItems?.reduce(
      (acc: number, item: CartItem) => acc + item.product.price * item.quantity,
      0
    ) ?? 0;

  if (isLoading)
    return <div className="text-center mt-10">Loading cart...</div>;
  if (error)
    return (
      <div className="text-red-500 text-center mt-10">
        Failed to load cart items.
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6 md:px-20">
      <h1 className="text-3xl font-bold mb-10">Your Cart</h1>
      <div
        className="font-bold flex items-center gap-1 mb-4 cursor-pointer"
        onClick={() => router.push("/")}
      >
        <IoChevronBackOutline />
        Back
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {cartItems!.map((item: CartItem) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow p-4 flex items-center gap-6"
            >
              <div className="relative w-32 h-32">
                <Image
                  src={item.product.image}
                  alt={item.product.title}
                  fill
                  className="object-contain rounded-lg"
                />
              </div>

              <div className="flex flex-col justify-between flex-grow">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="font-semibold text-lg">
                      {item.product.title}
                    </h2>
                    <p className="text-gray-500 mt-1">
                      ${Number(item.product.price).toFixed(2)}
                    </p>
                  </div>

                  <button
                    onClick={() => handleRemove(item.id)}
                    className="text-lg cursor-pointer text-red-500 hover:underline"
                  >
                    <RiDeleteBin6Line />
                  </button>
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <button
                    onClick={() =>
                      handleQuantityChange(item.id, item.quantity - 1)
                    }
                    className="w-8 h-7 text-gray-500 cursor-pointer border flex items-center justify-center border-gray-500 rounded hover:bg-gray-100"
                  >
                    −
                  </button>
                  <input
                    type="number"
                    value={item.quantity}
                    onChange={(e) =>
                      handleQuantityChange(item.id, parseInt(e.target.value))
                    }
                    className="w-10 h-7 cursor-pointer border-gray-500 text-gray-500 text-sm text-center border rounded"
                  />
                  <button
                    onClick={() =>
                      handleQuantityChange(item.id, item.quantity + 1)
                    }
                    className="w-8 h-7 text-gray-500 border cursor-pointer flex items-center justify-center border-gray-500 rounded hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="bg-white rounded-xl shadow p-6 h-fit">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

          <div className="flex justify-between text-gray-600 mb-2">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          <div className="flex justify-between text-gray-600 mb-4">
            <span>Shipping</span>
            <span>$0.00</span>
          </div>

          <hr className="my-4" />

          <div className="flex justify-between font-semibold text-lg">
            <span>Total</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          <Button className="w-full mt-6 bg-black text-white hover:bg-gray-800 rounded-lg">
            Checkout
          </Button>
        </div>
      </div>
    </div>
  );
}
