"use client";

import Link from "next/link";
import { useSession, signIn, signOut } from "next-auth/react";

export default function Header() {
  const { data: session } = useSession();

  return (
    <header className="w-full bg-white shadow-md sticky top-0 z-50">
      <nav className="container mx-auto flex justify-between items-center p-4">
        {/* Лого */}
        <Link href="/" className="text-2xl font-bold">
          Freedom Style
        </Link>

        {/* Меню */}
        <div className="flex items-center gap-6">
          <Link href="/#products" className="hover:text-gray-600 transition">
            Каталог
          </Link>
          <Link href="/cart" className="hover:text-gray-600 transition">
            Корзина
          </Link>

          {/* Если пользователь залогинен */}
          {session ? (
            <>
              <span className="text-gray-700">
                Привет, {session.user?.name || session.user?.email}
              </span>
              <button
                onClick={() => signOut()}
                className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition"
              >
                Выйти
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => signIn()}
                className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition"
              >
                Войти
              </button>
              <Link
                href="/register"
                className="bg-gray-200 text-black px-4 py-2 rounded hover:bg-gray-300 transition"
              >
                Создать аккаунт
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
