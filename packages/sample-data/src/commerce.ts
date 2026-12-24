import { products } from "./catalog.js";
import { orderLine, totalsOf } from "./rules.js";
import type { Order, OrderLine, Pick, Seller } from "./types.js";

function line(slug: string, quantity: number, pick?: Pick): OrderLine {
  const product = products.find((p) => p.slug === slug);
  if (!product) throw new Error(`No product with the slug "${slug}"`);
  return orderLine(product, quantity, pick);
}

function order(
  draft: Omit<Order, "subtotal" | "delivery" | "tax" | "total"> & { items: OrderLine[] },
): Order {
  return { ...draft, ...totalsOf(draft.items) };
}

export const orders: Order[] = [
  order({
    _id: "0f5a0000-0000-7000-8000-0000005e7a11",
    customer: "Ava Thompson",
    items: [
      line("rosehip-face-oil", 1),
      line("calendula-repair-balm", 2, { size: "Glass jar" }),
      line("lavender-oat-body-butter", 1, { weightGrams: 500 }),
    ],
    status: "delivered",
    paymentMethod: "stripe",
    paymentStatus: "paid",
    createdAt: "2026-12-10T10:30:00.000Z",
  }),
  order({
    _id: "0f5a0000-0000-7000-8000-0000005e7a12",
    customer: "Leo Martins",
    items: [line("neroli-face-mist", 1)],
    status: "out_for_delivery",
    paymentMethod: "cod",
    paymentStatus: "pending",
    createdAt: "2026-12-12T14:05:00.000Z",
  }),
];

export const seller: Seller = {
  _id: "0a6a0000-0000-7000-8000-00000000f001",
  storeName: "Rossi Botanica",
  slug: "rossi-botanica",
  brandId: "0b2a0000-0000-7000-8000-00000000c001",
  status: "active",
  commissionRate: 5,
  dispatched: 80,
  withdrawn: 25,
  requested: 15,
};
