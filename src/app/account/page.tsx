"use client";

import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

export default function AccountPage() {
  const { data: session, status } = useSession();
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    if (session?.user) {
      fetch("/api/order")
        .then((res) => res.json())
        .then((data) => setOrders(data));
    }
  }, [session]);

  if (status === "loading") return <p className="p-4">Загрузка...</p>;

  if (!session) {
    return (
      <div className="p-6 text-center">
        <h1 className="text-2xl font-bold mb-2">Вы не авторизованы</h1>
        <p>Пожалуйста, войдите в аккаунт.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Мой аккаунт</h1>
      <p className="mb-2">
        <strong>Email:</strong> {session.user.email}
      </p>
      <p className="mb-6">
        <strong>Имя:</strong> {session.user.name || "—"}
      </p>

      <h2 className="text-2xl font-semibold mb-3">Мои заказы</h2>
      {orders.length === 0 ? (
        <p>У вас пока нет заказов.</p>
      ) : (
        <ul className="space-y-3">
          {orders.map((order) => (
            <li
              key={order.id}
              className="border p-3 rounded shadow-sm bg-gray-50"
            >
              <p>
                <strong>Сумма:</strong> {order.total}₽
              </p>
              <p>
                <strong>Дата:</strong>{" "}
                {new Date(order.createdAt).toLocaleString("ru-RU")}
              </p>
              <p>
                <strong>Товары:</strong> {order.items}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
