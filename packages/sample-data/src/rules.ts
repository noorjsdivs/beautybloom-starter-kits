import type { Order, OrderLine, Pick, Product, Seller } from "./types.js";

/** Every rule about money lives here, so the API and all the apps agree. */

export const store = {
  currency: "USD",
  freeDeliveryFrom: 40,
  deliveryFee: 3.9,
  taxPercent: 8,
} as const;

export const round2 = (n: number): number => Math.round((n + Number.EPSILON) * 100) / 100;

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: store.currency });
export const money = (n: number): string => usd.format(n);

/** "250 g", "½ kg", "1 kg". */
export function formatGrams(grams: number): string {
  if (grams === 500) return "½ kg";
  return grams < 1000 ? `${grams} g` : `${grams / 1000} kg`;
}

/** The price of one pick: a weighed product costs `price × grams / base`. */
export function pickPrice(product: Product, pick: Pick = {}): number {
  if (product.sellBy !== "weight" || !pick.weightGrams) return product.price;
  return round2((product.price * pick.weightGrams) / product.baseWeightGrams);
}

/** Refuses a weight or a size the product does not offer. */
export function pickError(product: Product, pick: Pick = {}): string | null {
  if (product.sellBy === "weight") {
    if (!pick.weightGrams) return "Choose a weight.";
    if (!product.weightOptions.includes(pick.weightGrams)) return "That weight is not offered.";
  } else if (pick.weightGrams) return "This product is not sold by weight.";
  if (pick.size && !product.sizeOptions.includes(pick.size)) return "That size is not offered.";
  return null;
}

/** An order line, priced on the server from the product, never from a price the browser sends. */
export function orderLine(product: Product, quantity: number, pick: Pick = {}): OrderLine {
  const error = pickError(product, pick);
  if (error) throw new Error(`${product.name}: ${error}`);
  const perPick =
    product.sellBy === "weight" ? (pick.weightGrams ?? 0) / product.baseWeightGrams : 1;
  return {
    productId: product._id,
    name: product.name,
    ...pick,
    price: pickPrice(product, pick),
    quantity,
    stockUnits: round2(perPick * quantity),
  };
}

export function totalsOf(items: OrderLine[]) {
  const subtotal = round2(items.reduce((sum, line) => sum + line.price * line.quantity, 0));
  const delivery = subtotal >= store.freeDeliveryFrom ? 0 : store.deliveryFee;
  const tax = round2((subtotal * store.taxPercent) / 100);
  return { subtotal, delivery, tax, total: round2(subtotal + delivery + tax) };
}

/** The number a customer can quote and staff can find: the last six characters of the id. */
export const orderReference = (order: Order): string => `ORD-${order._id.slice(-6).toUpperCase()}`;

/**
 * A seller's money. Only what the store has dispatched can be withdrawn:
 * earnings alone are not a balance.
 */
export function sellerAccount(seller: Seller, orders: Order[], products: Product[]) {
  const own = new Set(products.filter((p) => p.brand._id === seller.brandId).map((p) => p._id));
  const gross = round2(
    orders
      .filter((order) => order.status === "delivered" || order.status === "completed")
      .flatMap((order) => order.items)
      .filter((line) => own.has(line.productId))
      .reduce((sum, line) => sum + line.price * line.quantity, 0),
  );
  const commission = round2((gross * seller.commissionRate) / 100);
  return {
    gross,
    commission,
    net: round2(gross - commission),
    dispatched: seller.dispatched,
    available: round2(seller.dispatched - seller.withdrawn - seller.requested),
  };
}
