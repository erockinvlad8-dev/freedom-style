"use client";
import { useState } from "react";
import { useCart } from "@/store/cart";

export default function CheckoutForm() {
  const { cart, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return alert("Корзина пуста!");

    setLoading(true);

    // Формируем сообщение для TG
    const orderText = `
🛒 Новый заказ!
👤 Имя: ${name}
📞 Телефон: ${phone}

📦 Товары:
${cart.map(item => `- ${item.title} x${item.quantity} = ${item.price * item.quantity}₽`).join("\n")}

💰 Итого: ${cart.reduce((sum, item) => sum + item.price * item.quantity, 0)}₽
    `;

    try {
      await fetch(`https://api.telegram.org/bot8385706389:AAGoG5mIbdhP5vpVCPcBAHx1ZoMB8pGfX5M/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: 1221354792, // твой chat_id
          text: orderText,
        }),
      });

      alert("✅ Заказ отправлен! Мы скоро с вами свяжемся.");
      clearCart();
      setName("");
      setPhone("");
    } catch (err) {
      alert("❌ Ошибка при отправке заказа");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto bg-white shadow-lg rounded-2xl p-6">
      <h2 className="text-2xl font-bold mb-4">Оформление заказа</h2>

      <input
        type="text"
        placeholder="Ваше имя"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        className="w-full p-2 border rounded-lg"
      />

      <input
        type="tel"
        placeholder="Телефон"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        required
        className="w-full p-2 border rounded-lg"
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition"
      >
        {loading ? "Отправка..." : "Оформить заказ"}
      </button>
    </form>
  );
}
