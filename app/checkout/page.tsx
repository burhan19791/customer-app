"use client";

import { fetchCartItems } from "@/services/cart-services";
import { CartItem } from "@/types/types";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

type FormData = {
  fullName: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
};

export default function CheckoutPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    if (!cartItems) return;
    handleCheckout(data, cartItems);
  };

  const router = useRouter();

  const queryClient = useQueryClient();

  const {
    data: cartItems,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["cart"],
    queryFn: fetchCartItems,
  });

  const handleCheckout = async (formData: FormData, cartItems: CartItem[]) => {
    const totals = calculateTotals(cartItems);

      const payload = {
        name: formData.fullName, // Now using fullName directly
        address: formData.address,
        items: cartItems.map((item) => ({
          product_id: item.product_id,
          quantity: item.quantity,
        })),
        subtotal: totals.subtotal,
        tax: totals.tax,
        shipping: totals.shipping,
        total: totals.total,
      };

    try {
      // place the order
      const res = await axios.post("http://localhost:5001/orders", payload);

      // ✅ Clear the cart after successful order
      await axios.delete("http://localhost:5001/cart");

      // Optional: refresh cart UI
      queryClient.invalidateQueries({ queryKey: ["cart"] });

      console.log("Order placed!", res.data);

      router.push("/order-success");
    } catch (err) {
      console.error("Failed to place order", err);
    }
  };

  const calculateTotals = (items: CartItem[]) => {
    const subtotal = items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );

    const shipping = subtotal > 0 ? 10 : 0; // Fixed shipping fee
    const tax = subtotal * 0.06; // 6% tax
    const total = subtotal + shipping + tax;

    return { subtotal, shipping, tax, total };
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-8">
      {/* Card container */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-7xl w-full flex rounded-3xl shadow-xl overflow-hidden bg-white"
        noValidate
      >
        {/* Left side: Shipping + Payment form */}
        <div className="flex-1 p-12 overflow-auto">
          <h2 className="text-4xl font-bold mb-12 text-gray-900">
            Shipping Details
          </h2>

          <div className="space-y-8 max-w-lg">
            {/* Full Name */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">
                Full Name
              </label>
              <input
                {...register("fullName", { required: "Full name is required" })}
                className={`w-full p-4 rounded-lg border border-gray-300 focus:border-black focus:outline-none transition ${
                  errors.fullName ? "border-red-500" : ""
                }`}
                placeholder="John Doe"
              />
              {errors.fullName && (
                <p className="mt-1 text-red-600 text-sm">
                  {errors.fullName.message}
                </p>
              )}
            </div>

            {/* Address */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">
                Address
              </label>
              <input
                {...register("address", { required: "Address is required" })}
                className={`w-full p-4 rounded-lg border border-gray-300 focus:border-black focus:outline-none transition ${
                  errors.address ? "border-red-500" : ""
                }`}
                placeholder="123 Main St."
              />
              {errors.address && (
                <p className="mt-1 text-red-600 text-sm">
                  {errors.address.message}
                </p>
              )}
            </div>

            {/* City, Postal Code, Country */}
            <div className="flex gap-6">
              <div className="flex-1">
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  City
                </label>
                <input
                  {...register("city", { required: "City is required" })}
                  className={`w-full p-4 rounded-lg border border-gray-300 focus:border-black focus:outline-none transition ${
                    errors.city ? "border-red-500" : ""
                  }`}
                  placeholder="New York"
                />
                {errors.city && (
                  <p className="mt-1 text-red-600 text-sm">
                    {errors.city.message}
                  </p>
                )}
              </div>

              <div className="flex-1">
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Postal Code
                </label>
                <input
                  {...register("postalCode", {
                    required: "Postal code is required",
                  })}
                  className={`w-full p-4 rounded-lg border border-gray-300 focus:border-black focus:outline-none transition ${
                    errors.postalCode ? "border-red-500" : ""
                  }`}
                  placeholder="10001"
                />
                {errors.postalCode && (
                  <p className="mt-1 text-red-600 text-sm">
                    {errors.postalCode.message}
                  </p>
                )}
              </div>

              <div className="flex-1">
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Country
                </label>
                <input
                  {...register("country", { required: "Country is required" })}
                  className={`w-full p-4 rounded-lg border border-gray-300 focus:border-black focus:outline-none transition ${
                    errors.country ? "border-red-500" : ""
                  }`}
                  placeholder="USA"
                />
                {errors.country && (
                  <p className="mt-1 text-red-600 text-sm">
                    {errors.country.message}
                  </p>
                )}
              </div>
            </div>

            {/* Payment Section */}
            <h2 className="text-4xl font-bold mt-16 mb-8 text-gray-900">
              Payment Details
            </h2>

            {/* Card Number */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">
                Card Number
              </label>
              <input
                {...register("cardNumber", {
                  required: "Card number is required",
                })}
                className={`w-full p-4 rounded-lg border border-gray-300 focus:border-black focus:outline-none transition ${
                  errors.cardNumber ? "border-red-500" : ""
                }`}
                placeholder="1234 5678 9012 3456"
                maxLength={19}
              />
              {errors.cardNumber && (
                <p className="mt-1 text-red-600 text-sm">
                  {errors.cardNumber.message}
                </p>
              )}
            </div>

            {/* Expiry Date + CVV */}
            <div className="flex gap-6">
              <div className="flex-1">
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Expiry Date
                </label>
                <input
                  {...register("expiryDate", {
                    required: "Expiry date is required",
                  })}
                  className={`w-full p-4 rounded-lg border border-gray-300 focus:border-black focus:outline-none transition ${
                    errors.expiryDate ? "border-red-500" : ""
                  }`}
                  placeholder="MM/YY"
                  maxLength={5}
                />
                {errors.expiryDate && (
                  <p className="mt-1 text-red-600 text-sm">
                    {errors.expiryDate.message}
                  </p>
                )}
              </div>

              <div className="flex-1">
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  CVV
                </label>
                <input
                  {...register("cvv", {
                    required: "CVV is required",
                    minLength: { value: 3, message: "CVV must be 3 digits" },
                    maxLength: {
                      value: 4,
                      message: "CVV must be 3 or 4 digits",
                    },
                  })}
                  className={`w-full p-4 rounded-lg border border-gray-300 focus:border-black focus:outline-none transition ${
                    errors.cvv ? "border-red-500" : ""
                  }`}
                  placeholder="123"
                  maxLength={4}
                  type="password"
                />
                {errors.cvv && (
                  <p className="mt-1 text-red-600 text-sm">
                    {errors.cvv.message}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right side: Summary */}
        <div className="w-96 bg-gray-900 text-white p-12 flex flex-col justify-between">
          <div>
            <h2 className="text-4xl font-semibold mb-8">Order Summary</h2>

            {cartItems ? (
              (() => {
                const { subtotal, shipping, tax, total } =
                  calculateTotals(cartItems);
                return (
                  <div className="space-y-6 text-lg">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Subtotal</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Shipping</span>
                      <span>${shipping.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Tax</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                    <hr className="my-8 border-gray-700" />
                    <div className="flex justify-between text-2xl font-bold">
                      <span>Total</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>
                );
              })()
            ) : (
              <p className="text-gray-400">Loading summary...</p>
            )}
          </div>

          <button
            type="submit"
            className="mt-12 w-full bg-black border border-white text-white py-4 rounded-lg font-semibold hover:bg-white hover:text-black transition"
          >
            Place Order
          </button>
        </div>
      </form>
    </div>
  );
}
