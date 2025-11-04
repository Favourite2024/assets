"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function HomePage() {
  const [device, setDevice] = useState("desktop");

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setDevice("mobile");
      else if (window.innerWidth < 1024) setDevice("tablet");
      else setDevice("desktop");
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 text-center">
      <h1 className="text-4xl font-bold mb-6">Welcome to Audiophile 🎧</h1>
      <p className="text-gray-600 mb-10">
        Explore our range of premium audio products. Choose your favorite category below.
      </p>

      <div className="grid md:grid-cols-3 gap-8 justify-center items-stretch">
        {/* Headphones */}
        <Link
          href="/headphones"
          className="bg-white shadow hover:shadow-lg transition p-6 rounded-lg"
        >
          <Image
  src={`/assets/product-xx59-headphones/${device}/image-category-page-preview.jpg`}
  alt="Headphones"
  width={300}
  height={300}
  className="mx-auto rounded-lg object-contain"
/>

          <h2 className="text-xl font-semibold mt-4">Headphones 🎧</h2>
          <p className="text-gray-500 mt-2">
            Discover the best in sound quality.
          </p>
        </Link>

        {/* Speakers */}
        <Link
          href="/speakers"
          className="bg-white shadow hover:shadow-lg transition p-6 rounded-lg"
        >
          <Image
            src={`/assets/product-zx9-speaker/${device}/image-category-page-preview.jpg`}
            alt="Speakers"
            width={300}
            height={300}
            className="mx-auto rounded-lg object-contain"
          />
          <h2 className="text-xl font-semibold mt-4">Speakers 🔊</h2>
          <p className="text-gray-500 mt-2">
            Experience deep, immersive sound.
          </p>
        </Link>

        {/* Earphones */}
        <Link
          href="/earphones"
          className="bg-white shadow hover:shadow-lg transition p-6 rounded-lg"
        >
          <Image
            src={`/assets/product-yx1-earphones/${device}/image-category-page-preview.jpg`}
            alt="Earphones"
            width={300}
            height={300}
            className="mx-auto rounded-lg object-contain"
          />
          <h2 className="text-xl font-semibold mt-4">Earphones 🎶</h2>
          <p className="text-gray-500 mt-2">
            Lightweight and comfortable, anywhere you go.
          </p>
        </Link>
      </div>
    </div>
  );
}
