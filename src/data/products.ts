export type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Футболка Freedom",
    price: 150000,
    image: "/tshirt.jpg",
    category: "Футболки",
  },
  {
    id: 2,
    name: "Рюкзак Freedom",
    price: 320000,
    image: "/backpack.jpg",
    category: "Рюкзаки",
  },
  {
    id: 3,
    name: "Куртка Freedom",
    price: 680000,
    image: "/jacket.jpg",
    category: "Куртки",
  },
];
