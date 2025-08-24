import "./globals.css";
import type { Metadata } from "next";
import { Toaster } from "sonner";
import Providers from "@/components/Providers";
import Header from "@/components/Header";
import ChatWidget from "@/components/ChatWidget"; // добавляем мини-чат

export const metadata: Metadata = {
  title: "Freedom Style",
  description: "Магазин одежды и аксессуаров",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body className="bg-gray-50 text-gray-900">
        <Providers>
          <Header />
          <main className="container mx-auto py-6">{children}</main>
          <Toaster position="top-right" richColors />
          <ChatWidget /> {/* мини-чат снизу слева */}
        </Providers>
      </body>
    </html>
  );
}
