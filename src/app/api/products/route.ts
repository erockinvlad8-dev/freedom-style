import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import { prisma } from "@/data/prisma";

// GET — возвращает все товары
export async function GET() {
  const products = await prisma.product.findMany();
  return NextResponse.json(products);
}

// POST — добавляет новый товар
export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Не авторизован" }, { status: 401 });
    }

    if (session.user.role !== "admin") {
      return NextResponse.json({ error: "Нет доступа" }, { status: 403 });
    }

    const { name, description, price, image } = await req.json();

    if (!name || !price || !image) {
      return NextResponse.json({ error: "Заполните все обязательные поля" }, { status: 400 });
    }

    const product = await prisma.product.create({
      data: { name, description, price, image },
    });

    return NextResponse.json(product);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Ошибка сервера" }, { status: 500 });
  }
}
