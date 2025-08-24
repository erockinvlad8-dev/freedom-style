import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";

const TELEGRAM_TOKEN = "8385706389:AAGoG5mIbdhP5vpVCPcBAHx1ZoMB8pGfX5M";
const CHAT_ID = "1221354792"; // ID вашего Telegram чата или пользователя

// Временное хранение сообщений
let messages: { id: number; text: string; from: string; email?: string }[] = [];
let counter = 1;

export async function GET() {
  // Отдаем все сообщения
  return NextResponse.json(messages);
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Не авторизован" }, { status: 401 });
    }

    const body = await req.json();
    const { text } = body;

    if (!text) {
      return NextResponse.json({ error: "Сообщение пустое" }, { status: 400 });
    }

    const message = {
      id: counter++,
      text,
      from: "user",
      email: session.user.email,
    };

    messages.push(message);

    // Отправляем в Telegram
    await fetch(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: `Новое сообщение от ${session.user.email}:\n\n${text}`,
      }),
    });

    return NextResponse.json({ ok: true, message });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Ошибка сервера" }, { status: 500 });
  }
}
