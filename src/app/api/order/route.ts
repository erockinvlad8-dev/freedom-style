import { NextResponse } from "next/server";
import prisma from "@/data/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";

const TELEGRAM_TOKEN = "8385706389:AAGoG5mIbdhP5vpVCPcBAHx1ZoMB8pGfX5M";
const CHAT_ID = "1221354792";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Не авторизован" }, { status: 401 });
    }

    const body = await req.json();
    const { name, phone, items, total } = body;

    if (!name || !phone || !items?.length) {
      return NextResponse.json({ error: "Некорректные данные" }, { status: 400 });
    }

    // Сохраняем заказ в базе
    const order = await prisma.order.create({
      data: {
        user: { connect: { email: session.user.email } },
        items: {
          create: items.map((i: any) => ({
            productId: i.id,
            quantity: i.quantity,
          })),
        },
        total,
      },
    });

    // Отправляем в Telegram
    const text = `🛒 Новый заказ!\n\n👤 Имя: ${name}\n📞 Телефон: ${phone}\n\n📦 Товары:\n${items
      .map((i: any) => `— ${i.name} x${i.quantity} = ${i.price * i.quantity} сум`)
      .join("\n")}\n\n💰 Итого: ${total.toLocaleString()} сум`;

    await fetch(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: CHAT_ID, text }),
    });

    return NextResponse.json({ ok: true, orderId: order.id });
  } catch (error) {
    console.error("Ошибка заказа:", error);
    return NextResponse.json({ error: "Ошибка сервера" }, { status: 500 });
  }
}
