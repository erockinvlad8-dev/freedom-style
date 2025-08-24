"use client";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

export default function OrdersPage() {
  const { data: session } = useSession();
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    if (session) {
      fetch("/api/orders")
        .then((res) => res.json())
        .then(setOrders);
    }
  }, [session]);

  if (!session) {
    return <p className="p-10">⚠️ Войдите, чтобы посмотреть заказы.</p>;
  }

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-5">📦 Мои заказы</h1>
      {orders.length === 0 ? (
        <p>У вас пока нет заказов.</p>
      ) : (
        <ul className="space-y-4">
          {orders.map((order) => (
            <li key={order.id} className="border p-4 rounded-lg shadow">
              <p>Сумма: {order.total} сум</p>
              <p>Товары: {order.items}</p>
              <p className="text-gray-500">Дата: {new Date(order.createdAt).toLocaleString()}</p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
