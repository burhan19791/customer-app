import AddToCartButton from "@/app/components/add-to-cart-btn";
import Navbar from "@/app/components/navbar";
import { addToCart } from "@/services/cart-services";
import Image from "next/image";
import { notFound } from "next/navigation";

type Props = {
  params: {
    id: string;
  };
};

export default async function ProductViewPage({ params }: Props) {
  const { id } = params;

  const res = await fetch(`http://localhost:5001/products/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) return notFound();

  const product = await res.json();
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

  return (
    <>
      <Navbar />
      <div className="mx-auto px-8 md:px-16 lg:px-20 mt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Left: Product Image */}
          <div className="relative w-full h-[500px] rounded-xl bg-white shadow-md overflow-hidden">
            <Image
              src={product.image || "/placeholder.jpg"}
              alt={product.title}
              fill
              className="object-contain object-center"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
          {/* Right: Product Info */}
          <div className="space-y-6">
            <h1 className="text-4xl font-bold text-gray-900">
              {product.title}
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed">
              {product.description}
            </p>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex gap-0.5 text-yellow-400 text-lg">
                {"★".repeat(Math.round(product.rating || 4))}
                {"☆".repeat(5 - Math.round(product.rating || 4))}
              </div>
              <span className="text-gray-500">({product.rating})</span>
            </div>

            {/* Price */}
            <div className="text-3xl font-semibold text-black">
              ${product.price}
            </div>

            {/* Availability */}
            <div className="text-sm text-gray-500">
              Status:{" "}
              <span
                className={`${
                  product.availability === "In Stock"
                    ? "text-green-600"
                    : product.availability === "Low Stock"
                    ? "text-yellow-500"
                    : "text-red-500"
                } font-medium`}
              >
                {product.availability}
              </span>
            </div>

            {/* Add to Cart Button */}
            <AddToCartButton productId={product.id} />
          </div>
        </div>

        {/* Recommended Products */}
        <div className="mt-20">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            You might also like
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition p-4"
              >
                <div className="aspect-[4/3] bg-gray-100 rounded-md mb-4" />
                <div className="h-4 w-3/4 bg-gray-200 rounded mb-2" />
                <div className="h-4 w-1/2 bg-gray-200 rounded" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
