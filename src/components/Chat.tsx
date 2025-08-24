"use client";
import { useState, useEffect } from "react";

interface ChatProps {
  onClose: () => void;
}

interface Message {
  id: number;
  text: string;
  from: string;
}

export default function Chat({ onClose }: ChatProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");

  const fetchMessages = async () => {
    const res = await fetch("/api/chat");
    const data = await res.json();
    setMessages(data);
  };

  const sendMessage = async () => {
    if (!newMessage) return;
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: newMessage }),
    });
    const data = await res.json();
    setMessages((prev) => [...prev, data]);
    setNewMessage("");
  };

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 3000); // обновление каждые 3 сек
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-0 right-0 w-80 h-96 bg-white border rounded shadow-lg flex flex-col">
      <div className="flex justify-between p-2 border-b">
        <h3 className="font-bold">Чат с модератором</h3>
        <button onClick={onClose} className="text-red-500 font-bold">X</button>
      </div>
      <div className="flex-1 p-2 overflow-y-auto flex flex-col gap-1">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`p-2 rounded max-w-[70%] ${
              m.from === "user" ? "bg-blue-100 self-end" : "bg-gray-200 self-start"
            }`}
          >
            {m.text}
          </div>
        ))}
      </div>
      <div className="flex p-2 border-t">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          className="flex-1 border rounded px-2 py-1"
        />
        <button onClick={sendMessage} className="ml-2 bg-green-600 text-white px-3 rounded">
          Отправить
        </button>
      </div>
    </div>
  );
}
