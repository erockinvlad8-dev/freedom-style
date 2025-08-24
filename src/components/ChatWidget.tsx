"use client";

import { useState, useEffect, useRef } from "react";
import { useSession } from "next-auth/react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  id: number;
  text: string;
  from: string;
  email?: string;
}

export default function ChatWidget() {
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => bottomRef.current?.scrollIntoView({ behavior: "smooth" });

  useEffect(() => {
    if (!open) return;
    const fetchMessages = async () => {
      try {
        const res = await fetch("/api/chat");
        const data: Message[] = await res.json();
        setMessages(data);
        scrollToBottom();
      } catch (err) {
        console.error(err);
      }
    };

    fetchMessages();
    const interval = setInterval(fetchMessages, 3000);
    return () => clearInterval(interval);
  }, [open]);

  const sendMessage = async () => {
    if (!newMessage || !session) return;
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: newMessage }),
      });
      const data = await res.json();
      if (data.ok) {
        setNewMessage("");
        setMessages((prev) => [...prev, { id: Date.now(), text: newMessage, from: "user" }]);
        scrollToBottom();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="fixed bottom-4 left-4 z-50">
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.3 }}
            className="w-96 h-96 rounded-3xl overflow-hidden shadow-2xl flex flex-col"
            style={{
              background: "linear-gradient(135deg, rgba(0,0,0,0.9), rgba(0,50,255,0.7))",
            }}
          >
            <div className="flex justify-between items-center p-3 bg-black bg-opacity-80 rounded-t-3xl text-white">
              <h3 className="font-bold">Чат с модератором</h3>
              <button
                onClick={() => setOpen(false)}
                className="text-red-400 font-bold hover:text-red-600 transition rounded-full px-2"
              >
                X
              </button>
            </div>

            <div className="flex-1 p-3 overflow-y-auto space-y-2">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`p-2 rounded-2xl max-w-[70%] ${
                    m.from === "user"
                      ? "bg-blue-700 text-white self-end"
                      : "bg-gray-800 text-white self-start"
                  }`}
                >
                  {m.text}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            <div className="flex p-3 border-t border-gray-700">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                className="flex-1 border rounded-2xl px-3 py-1 bg-black bg-opacity-50 text-white placeholder-gray-300 focus:outline-none"
                placeholder="Введите сообщение..."
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              />
              <button
                onClick={sendMessage}
                className="ml-2 px-4 py-2 rounded-2xl bg-gray-900 text-white font-semibold hover:bg-gray-700 transition"
              >
                Отправить
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setOpen(true)}
            className="bg-black text-white px-4 py-2 rounded-full shadow-lg hover:bg-gray-800 transition flex items-center gap-2"
          >
            💬 Чат
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
