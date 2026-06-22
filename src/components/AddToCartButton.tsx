"use client";

import { useState } from "react";
import { useCart } from "@/app/context/CartContext";

type Props = {
  product: {
    _id: string;
    name: string;
    price: number;
    slug: string;
    imageUrl: string;
    collection: string;
    stock: boolean;
  };
};

export default function AddToCartButton({ product }: Props) {
  const { addItem, items } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const inCart = items.some((i) => i._id === product._id);

  function handleAdd() {
    if (!product.stock) return;
    addItem({
      _id: product._id,
      name: product.name,
      price: product.price,
      slug: product.slug,
      imageUrl: product.imageUrl,
      collection: product.collection,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  }

  if (!product.stock) {
    return (
      <button
        disabled
        className="w-full font-sans text-[10px] font-medium tracking-[0.2em] uppercase py-4 border border-black/[0.08] text-[#7A7670] opacity-35 cursor-not-allowed transition-colors duration-300"
      >
        Unavailable
      </button>
    );
  }

  return (
    <button
      onClick={handleAdd}
      className={`w-full font-sans text-[10px] font-medium tracking-[0.2em] uppercase py-4 border transition-all duration-300 ${
        justAdded
          ? "bg-[#0D0D0B] border-[#0D0D0B] text-white"
          : inCart
          ? "bg-[#0D0D0B] border-[#0D0D0B] text-white"
          : "bg-transparent border-black/[0.12] text-[#0D0D0B] hover:bg-[#0D0D0B] hover:border-[#0D0D0B] hover:text-white"
      }`}
    >
      {justAdded ? "✓ Added to Cart" : inCart ? "✓ In Cart — Add Another" : "Add to Cart"}
    </button>
  );
}