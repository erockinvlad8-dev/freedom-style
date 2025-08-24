"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function CheckoutButton() {
  const { data: session } = useSession();
  const router = useRouter();

  const handleCheckout = () => {
    if (!session) {
      router.push("/login"); // Если не вошёл → редиректим
    } else {
      router.push("/checkout"); // Если вошёл → продолжаем
    }
  };

  return (
    <button
      onClick={handleCheckout}
      className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
    >
      Оформить заказ
    </button>
  );
}
