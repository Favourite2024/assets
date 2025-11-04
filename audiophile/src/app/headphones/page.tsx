"use client";

import Image from "next/image";
import Link from "next/link";
import products from "../data/products";


export default function HeadphonesPage() {
  const filteredProducts = products.filter(
    (p) => p.category === "headphones"
  );

  return (
    <div className="min-h-screen py-10 px-6 text-center">
      <h1 className="text-3xl font-bold mb-10">
        Headphones <span className="text-purple-500">🎧</span>
      </h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map((product) => (
          <Link key={product.id} href={`/product/${product.slug}`}>
            <div className="bg-white rounded-lg shadow hover:shadow-lg transition p-6 cursor-pointer flex flex-col justify-between text-center">
              <Image
                src={product.images.preview}
                alt={product.name}
                width={300}
                height={300}
                className="rounded-md object-cover mx-auto mb-6"
                unoptimized
              />
              <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
              <p className="text-gray-500 mb-4 text-sm leading-relaxed">
                {product.description}
              </p>
              <p className="text-lg font-bold">${product.price}</p>
            </div>
          </Link>
        ))}
      </div>

      <footer className="mt-20 text-sm text-gray-500">
        © 2025 Audiophile — Stage 3 Build
      </footer>
    </div>
  );
}
