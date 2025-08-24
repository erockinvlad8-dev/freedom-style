"use client";

import { useCart } from "@/store/cart";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function CheckoutPage() {
  const { items, clearCart } = useCart();
  const [delivery, setDelivery] = useState("pickup");
  const [payment, setPayment] = useState("uzcard");
  const [promo, setPromo] = useState("");
  const [discount, setDiscount] = useState(0);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orders, setOrders] = useState<any[]>([]);

  // загрузка истории заказов
  useEffect(() => {
    const saved = localStorage.getItem("orders");
    if (saved) setOrders(JSON.parse(saved));
  }, []);

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  let total = subtotal;
  if (promo === "SALE10") {
    total = total * 0.9;
  } else if (promo === "FREEDELIVERY" && delivery === "courier" && subtotal >= 200000) {
    // бесплатная доставка
  } else if (delivery === "courier") {
    total += 20000; // доставка 20.000
  }

  const handleOrder = () => {
    const newOrder = {
      items,
      delivery,
      payment,
      total,
      date: new Date().toLocaleString(),
    };

    const updatedOrders = [...orders, newOrder];
    setOrders(updatedOrders);
    localStorage.setItem("orders", JSON.stringify(updatedOrders));

    clearCart();
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <main className="p-10 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white shadow-lg rounded-2xl p-10 max-w-lg mx-auto"
        >
          <h1 className="text-3xl font-bold text-green-600">✅ Спасибо за заказ!</h1>
          <p className="mt-3 text-gray-600">
            Мы свяжемся с вами для подтверждения.
          </p>

          <div className="mt-6 flex flex-col gap-3">
            <button
              onClick={() =>
                navigator.clipboard.writeText(`Заказ: ${total} сум`)
              }
              className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
            >
              📋 Скопировать заказ
            </button>
            <a
              href={`https://wa.me/?text=Я сделал заказ на ${total} сум`}
              target="_blank"
              className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
            >
              📲 Отправить в WhatsApp
            </a>
          </div>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="p-10">
      <h1 className="text-4xl font-bold mb-8">📝 Оформление заказа</h1>

      {/* Доставка */}
      <div className="mb-6">
        <h2 className="font-semibold mb-2">Способ доставки</h2>
        <div className="flex gap-4">
          <button
            onClick={() => setDelivery("pickup")}
            className={`px-4 py-2 rounded-lg border ${
              delivery === "pickup" ? "bg-black text-white" : "bg-gray-100"
            }`}
          >
            🚶 Самовывоз
          </button>
          <button
            onClick={() => setDelivery("courier")}
            className={`px-4 py-2 rounded-lg border ${
              delivery === "courier" ? "bg-black text-white" : "bg-gray-100"
            }`}
          >
            🚚 Курьер (+20 000 сум)
          </button>
        </div>
      </div>

      {/* Оплата */}
      <div className="mb-6">
        <h2 className="font-semibold mb-2">Способ оплаты</h2>
        <div className="flex gap-4">
          <button
            onClick={() => setPayment("uzcard")}
            className={`px-4 py-2 rounded-lg border ${
              payment === "uzcard" ? "bg-black text-white" : "bg-gray-100"
            }`}
          >
            💳 Uzcard
          </button>
          <button
            onClick={() => setPayment("visa")}
            className={`px-4 py-2 rounded-lg border ${
              payment === "visa" ? "bg-black text-white" : "bg-gray-100"
            }`}
          >
            💳 Visa
          </button>
        </div>
      </div>

      {/* Промокод */}
      <div className="mb-6">
        <h2 className="font-semibold mb-2">Промокод</h2>
        <input
          type="text"
          value={promo}
          onChange={(e) => setPromo(e.target.value)}
          placeholder="Введите промокод"
          className="px-4 py-2 border rounded-lg w-full"
        />
        {promo === "SALE10" && (
          <p className="text-green-600 mt-2">✔ Скидка 10% применена!</p>
        )}
        {promo === "FREEDELIVERY" && subtotal >= 200000 && delivery === "courier" && (
          <p className="text-green-600 mt-2">✔ Бесплатная доставка!</p>
        )}
      </div>

      {/* Итог */}
      <div className="bg-white p-6 rounded-lg shadow-md max-w-md">
        <h2 className="text-2xl font-bold mb-3">Итого</h2>
        <p className="text-lg">{total.toLocaleString()} сум</p>

        <button
          onClick={handleOrder}
          className="mt-6 w-full px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition"
        >
          ✅ Подтвердить заказ
        </button>
      </div>
    </main>
  );
}
