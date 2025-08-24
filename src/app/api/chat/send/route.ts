import { NextResponse } from "next/server";
import prisma from "@/data/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) return NextResponse.json({ error: "Не авторизован" }, { status: 401 });

    const body = await req.json();
    const { text } = body;
    if (!text) return NextResponse.json({ error: "Пустое сообщение" }, { status: 400 });

    // Сохраняем сообщение
    const message = await prisma.chatMessage.create({
      data: {
        user: { connect: { email: session.user.email } },
        text,
      },
    });

    return NextResponse.json({ ok: true, message });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Ошибка сервера" }, { status: 500 });
  }
}
