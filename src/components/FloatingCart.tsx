"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/store/cart";
import Link from "next/link";

export default function FloatingCart() {
  const { items } = useCart();
  const [open, setOpen] = useState(false);

  const total = items.reduce(
    (acc, item) => acc + item.price * (item.quantity || 1),
    0
  );

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Кнопка корзины */}
      <motion.button
        onClick={() => setOpen(!open)}
        whileTap={{ scale: 0.9 }}
        className="relative w-14 h-14 bg-black text-white rounded-full shadow-lg flex items-center justify-center"
      >
        <ShoppingCart size={24} />
        {items.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
            {items.length}
          </span>
        )}
      </motion.button>

      {/* Мини-окно */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.25 }}
            className="absolute bottom-20 right-0 w-72 bg-white rounded-xl shadow-xl p-4"
          >
            <h3 className="text-lg font-semibold mb-3">Корзина</h3>
            {items.length === 0 ? (
              <p className="text-gray-500">Корзина пуста</p>
            ) : (
              <>
                <ul className="space-y-2 max-h-48 overflow-y-auto">
                  {items.map((item) => (
                    <li key={item.id} className="flex justify-between text-sm">
                      <span>{item.name}</span>
                      <span>
                        {(item.quantity || 1)} × {item.price}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 font-bold">Итого: {total} сум</p>
                <Link
                  href="/cart"
                  onClick={() => setOpen(false)}
                  className="mt-3 block w-full bg-black text-white text-center py-2 rounded-lg hover:bg-gray-800 transition"
                >
                  Перейти в корзину
                </Link>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
