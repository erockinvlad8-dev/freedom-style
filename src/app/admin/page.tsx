"use client";

import { useState } from "react";
import { toast } from "sonner";

export default function AdminPage() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  const handleAddProduct = async () => {
    if (!name || !price || !image) {
      toast.error("Заполните все обязательные поля!");
      return;
    }

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          description,
          price: parseFloat(price),
          image,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        toast.error(data.error || "Ошибка при добавлении товара");
        return;
      }

      toast.success(`${name} успешно добавлен!`);

      // Очистка формы
      setName("");
      setDescription("");
      setPrice("");
      setImage("");
    } catch (err) {
      console.error(err);
      toast.error("Ошибка сервера");
    }
  };

  return (
    <main className="p-10 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Админка — Добавить товар</h1>
      <div className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Название"
          value={name}
          onChange={e => setName(e.target.value)}
          className="border p-2 rounded"
        />
        <input
          type="text"
          placeholder="Описание (необязательно)"
          value={description}
          onChange={e => setDescription(e.target.value)}
          className="border p-2 rounded"
        />
        <input
          type="number"
          placeholder="Цена"
          value={price}
          onChange={e => setPrice(e.target.value)}
          className="border p-2 rounded"
        />
        <input
          type="text"
          placeholder="URL изображения"
          value={image}
          onChange={e => setImage(e.target.value)}
          className="border p-2 rounded"
        />

        <button
          onClick={handleAddProduct}
          className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
        >
          Добавить товар
        </button>
      </div>
    </main>
  );
}
