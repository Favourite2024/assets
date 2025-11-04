"use client";

import Image from "next/image";
import { useParams } from "next/navigation";
import { products } from "../../data/products";
import { useCart } from "../../../context/CartContext";
import { useState } from "react";

export default function ProductDetail() {
  const params = useParams();
  const { addToCart } = useCart();
  const product = products.find((p) => p.slug === params.slug);

  // State for swapping main image when gallery is clicked
  const [activeImage, setActiveImage] = useState(product?.images.product);

  if (!product) {
    return (
      <div className="text-center py-16">
        <h1 className="text-2xl font-bold text-red-500">Product Not Found</h1>
        <p className="text-gray-500">Please return to the shop.</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 space-y-16">
      {/* Product Overview */}
      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* Left: Main Product Image */}
        <div className="flex justify-center">
          <Image
            src={activeImage}
            alt={product.name}
            width={550}
            height={550}
            className="rounded-xl shadow-md object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>

        {/* Right: Details */}
        <div>
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
          <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>
          <p className="text-2xl font-semibold mb-6">${product.price}</p>

          <button
            onClick={() =>
              addToCart({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.images.preview,
                quantity: 1,
              })
            }
            className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition"
          >
            Add to Cart
          </button>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="grid grid-cols-3 gap-6">
        {product.images.gallery.map((img, index) => (
          <div
            key={index}
            onClick={() => setActiveImage(img)}
            className="cursor-pointer transform hover:scale-105 transition-transform duration-200"
          >
            <Image
              src={img}
              alt={`${product.name} view ${index + 1}`}
              width={400}
              height={400}
              className={`rounded-lg object-cover shadow-sm ${
                activeImage === img ? "ring-4 ring-black" : ""
              }`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
