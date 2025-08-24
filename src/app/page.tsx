"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useCart } from "@/store/cart";
import FloatingCart from "@/components/FloatingCart";
import { toast } from "sonner";

interface Product {
  id: number;
  name: string;
  description?: string;
  price: number;
  image: string;
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products");
        if (!res.ok) throw new Error("Ошибка загрузки товаров");
        const data: Product[] = await res.json();
        setProducts(data);
      } catch (err) {
        console.error(err);
        toast.error("Не удалось загрузить товары");
      }
    };

    fetchProducts();
  }, []);

  return (
    <main className="p-10">
      {/* Hero */}
      <section className="relative bg-gradient-to-r from-black via-gray-900 to-black text-white rounded-2xl mb-12 overflow-hidden">
        <div className="p-12 sm:p-20 relative z-10">
          <h1 className="text-5xl sm:text-6xl font-extrabold mb-6">Freedom Style</h1>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl">
            Будь в стиле каждый день ✨. Футболки, рюкзаки, куртки и многое другое для твоего образа.
          </p>
          <a href="#products">
            <button className="px-6 py-3 bg-white text-black font-semibold rounded-xl shadow-md hover:bg-gray-200 transition">
              Смотреть коллекцию
            </button>
          </a>
        </div>
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1521335629791-ce4aec67dd47?auto=format&fit=crop&w=1400&q=80"
            alt="Fashion Banner"
            className="w-full h-full object-cover opacity-40"
          />
        </div>
      </section>

      {/* Products */}
      <h2 id="products" className="text-3xl font-bold mb-6">Наши товары</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map(product => (
          <motion.div
            key={product.id}
            whileHover={{ scale: 1.05 }}
            className="bg-white rounded-xl shadow-md overflow-hidden"
          >
            <img src={product.image} alt={product.name} className="w-full h-60 object-cover"/>
            <div className="p-4">
              <h3 className="text-lg font-semibold">{product.name}</h3>
              <p className="text-gray-600 mb-3">{product.price.toLocaleString()} сум</p>
              <button
                onClick={() => {
                  addToCart(product);
                  toast.success(`${product.name} добавлен в корзину`);
                }}
                className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition"
              >
                В корзину
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Floating Cart */}
      <FloatingCart />
    </main>
  );
}
