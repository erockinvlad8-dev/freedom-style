// src/app/cart/page.tsx (или CartPage.tsx)
"use client";

import { useCart } from "@/store/cart";
import { motion } from "framer-motion";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import ChatWidget from "@/components/ChatWidget"; // ✅ импортируем наш чат

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, clearCart } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const { data: session } = useSession();
  const router = useRouter();

  const total = items.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  const handleCheckout = async () => {
    if (!name || !phone) {
      alert("Заполните все поля!");
      return;
    }

    if (!session) {
      router.push("/login");
      return;
    }

    const orderData = { name, phone, items, total };

    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });

      if (!res.ok) {
        const data = await res.json();
        alert(data.error || "Ошибка при оформлении заказа");
        return;
      }

      alert("✅ Заказ отправлен! Скоро мы с вами свяжемся.");
      clearCart();
      setShowCheckout(false);
    } catch (error) {
      console.error(error);
      alert("❌ Ошибка сервера");
    }
  };

  return (
    <main className="p-10 relative">
      <h1 className="text-4xl font-bold mb-8">🛒 Ваша корзина</h1>

      {/* Содержимое корзины */}
      {items.length === 0 ? (
        <p className="text-gray-600">Корзина пуста.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="md:col-span-2 space-y-6">
            {items.map((item) => (
              <motion.div
                key={item.id}
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-6 bg-white rounded-xl shadow-md p-5"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h2 className="text-lg font-semibold">{item.name}</h2>
                  <p className="text-gray-500">{item.price} сум</p>
                  <div className="flex items-center gap-3 mt-3">
                    <button
                      onClick={() =>
                        updateQuantity(
                          item.id,
                          Math.max(1, (item.quantity || 1) - 1)
                        )
                      }
                      className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                    >
                      -
                    </button>
                    <span>{item.quantity || 1}</span>
                    <button
                      onClick={() =>
                        updateQuantity(item.id, (item.quantity || 1) + 1)
                      }
                      className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex flex-col items-end">
                  <p className="font-bold">
                    {(item.price * (item.quantity || 1)).toLocaleString()} сум
                  </p>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 hover:underline mt-2"
                  >
                    Удалить
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 h-fit">
            <h2 className="text-2xl font-bold mb-4">Итого</h2>
            <p className="text-lg mb-6">
              {total.toLocaleString()} <span className="text-gray-500">сум</span>
            </p>

            <button
              onClick={() => {
                if (!session) {
                  router.push("/login");
                } else {
                  setShowCheckout(true);
                }
              }}
              className="w-full px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition"
            >
              Оформить заказ
            </button>

            <button
              onClick={clearCart}
              className="w-full px-6 py-3 mt-3 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
            >
              Очистить корзину
            </button>
          </div>
        </div>
      )}

      {/* Чат для корзины */}
      <ChatWidget />
    </main>
  );
}
