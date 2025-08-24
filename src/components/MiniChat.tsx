"use client";

import { useState, useEffect, useRef } from "react";
import { useSession } from "next-auth/react";

interface Message {
  id: number;
  text: string;
  from: "user" | "moderator";
}

export default function MiniChat() {
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const sendMessage = async () => {
    if (!newMessage.trim() || !session?.user?.email) return;

    const messageData = {
      text: newMessage,
      email: session.user.email,
    };

    try {
      await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(messageData),
      });

      setMessages((prev) => [
        ...prev,
        { id: prev.length + 1, text: newMessage, from: "user" },
      ]);
      setNewMessage("");
      scrollToBottom();
    } catch (error) {
      console.error("Ошибка отправки сообщения:", error);
    }
  };

  useEffect(() => {
    // автозагрузка сообщений (если нужно)
    const fetchMessages = async () => {
      try {
        const res = await fetch("/api/chat");
        const data = await res.json();
        setMessages(data);
        scrollToBottom();
      } catch (err) {
        console.error(err);
      }
    };

    fetchMessages();
    const interval = setInterval(fetchMessages, 5000);
    return () => clearInterval(interval);
  }, []);

  if (!session?.user) return null; // показываем только авторизованным

  return (
    <div className="fixed bottom-5 left-5 z-50">
      {/* Кнопка открытия/закрытия */}
      <button
        className={`bg-purple-600 text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg hover:bg-purple-700 transition`}
        onClick={() => setOpen(!open)}
      >
        💬
      </button>

      {/* Чат окно */}
      <div
        className={`mt-2 bg-white w-80 h-96 rounded-xl shadow-lg flex flex-col transition-all duration-300 overflow-hidden ${
          open ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-20 pointer-events-none"
        }`}
      >
        {/* Заголовок */}
        <div className="flex justify-between items-center bg-purple-600 text-white p-3">
          <h3 className="font-bold text-sm">Чат с модератором</h3>
          <button onClick={() => setOpen(false)} className="font-bold">X</button>
        </div>

        {/* Сообщения */}
        <div className="flex-1 p-2 overflow-y-auto flex flex-col gap-2">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`p-2 rounded max-w-[70%] ${
                m.from === "user" ? "bg-purple-100 self-end" : "bg-gray-200 self-start"
              }`}
            >
              {m.text}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Отправка */}
        <div className="flex border-t p-2 gap-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Введите сообщение..."
            className="flex-1 border rounded px-2 py-1 focus:outline-purple-500"
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button
            onClick={sendMessage}
            className="bg-purple-600 text-white px-3 py-1 rounded hover:bg-purple-700 transition"
          >
            Отправить
          </button>
        </div>
      </div>
    </div>
  );
}
