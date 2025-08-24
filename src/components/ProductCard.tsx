"use client";

import { useCart } from "@/store/cart";

type ProductCardProps = {
  id: number;
  name: string;
  price: number;
  image: string;
};

export default function ProductCard({ id, name, price, image }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-2xl shadow-md p-4 flex flex-col items-center hover:shadow-xl transition">
      <img src={image} alt={name} className="w-40 h-40 object-cover rounded-xl mb-3" />
      <h3 className="text-lg font-semibold">{name}</h3>
      <p className="text-gray-500">{price} UZS</p>
      <button
        onClick={() => addToCart({ id, name, price })}
        className="mt-3 px-4 py-2 bg-black text-white rounded-xl hover:bg-gray-800 transition"
      >
        В корзину
      </button>
    </div>
  );
}
