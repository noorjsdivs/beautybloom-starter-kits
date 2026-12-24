import {
  brands,
  categories,
  orders,
  pickError,
  products,
  reviews,
  seller,
  sellerAccount,
  totalsOf,
} from "./index.js";

/** Checks the sample records against the store's rules. Runs on every build. */
const problems: string[] = [];
const check = (ok: boolean, where: string, what: string) => {
  if (!ok) problems.push(`${where}: ${what}`);
};
const unique = (values: string[]) => new Set(values).size === values.length;

check(unique(products.map((p) => p.slug)), "products", "two share a slug");
check(unique(categories.map((c) => c.slug)), "categories", "two share a slug");
check(
  unique([...products, ...categories, ...brands, ...reviews, ...orders].map((r) => r._id)),
  "records",
  "two share an id",
);

for (const c of categories) {
  const parent = categories.find((other) => other._id === c.parent);
  check(c.parent === null ? c.level === 0 : parent?.level === 0, c.slug, "wrong place in the tree");
}

for (const p of products) {
  check(p.price > 0, p.slug, "price must be above 0");
  check(!p.compareAtPrice || p.compareAtPrice > p.price, p.slug, "former price must be higher");
  check(Number.isFinite(p.stock) && p.stock >= 0, p.slug, "stock can't be negative");
  check(p.images.length > 0, p.slug, "needs a picture");
  check(
    (p.sellBy === "weight") === p.weightOptions.length > 0,
    p.slug,
    "weights don't match sellBy",
  );
  check(!(p.sellBy === "weight" && p.sizeOptions.length), p.slug, "has both weights and sizes");
}

for (const o of orders) {
  const totals = totalsOf(o.items);
  check(totals.total === o.total, o._id, `total should be ${totals.total}`);
  for (const item of o.items) {
    const product = products.find((p) => p._id === item.productId);
    check(product?.approvalStatus === "approved", o._id, `${item.name} is not listed`);
    const pick = { weightGrams: item.weightGrams, size: item.size };
    if (product) check(!pickError(product, pick), o._id, `${item.name}: a pick it doesn't offer`);
  }
}

const account = sellerAccount(seller, orders, products);
check(account.dispatched <= account.net, seller.slug, "dispatched more than was earned");
check(account.available >= 0, seller.slug, "withdrew more than was dispatched");

if (problems.length) {
  console.error(problems.map((p) => `✗ ${p}`).join("\n"));
  process.exit(1);
}
console.info(
  `✓ sample data: ${products.length} products, ${categories.length} categories, ${orders.length} orders`,
);
