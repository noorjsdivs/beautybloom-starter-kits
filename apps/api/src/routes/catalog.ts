import {
  brands,
  categories,
  categoryIds,
  listedProducts,
  type Product,
  productBySlug,
  reviews,
} from "@beauty-bloom/sample-data";
import { type Request, Router } from "express";
import { env } from "../env.js";
import { HttpError } from "../middleware/errors.js";

export const catalogRouter = Router();

const text = (value: unknown): string => (typeof value === "string" ? value.trim() : "");

function wholeNumber(req: Request, name: string, fallback: number, max: number): number {
  const raw = text(req.query[name]);
  if (!raw) return fallback;
  const value = Number(raw);
  if (!Number.isInteger(value) || value < 1) {
    throw new HttpError(400, `${name} must be a whole number from 1.`);
  }
  return Math.min(value, max);
}

/** Lists are paged on the server, 20 by default. */
function paged<T>(req: Request, all: T[]) {
  const page = wholeNumber(req, "page", 1, 10_000);
  const perPage = wholeNumber(req, "perPage", 20, 200);
  const pages = Math.max(1, Math.ceil(all.length / perPage));
  const rows = all.slice((page - 1) * perPage, page * perPage);
  return { rows, meta: { total: all.length, page, pages, perPage } };
}

const absolute = (path: string) => `${env.webUrl}${path}`;

const sent = (product: Product): Product => ({
  ...product,
  image: absolute(product.image),
  images: product.images.map(absolute),
});

const SORTS: Record<string, (a: Product, b: Product) => number> = {
  newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
  rating: (a, b) => b.averageRating - a.averageRating,
  off: (a, b) => b.discountPercentage - a.discountPercentage,
};

catalogRouter.get("/products", (req, res) => {
  const search = text(req.query.search).toLowerCase();
  const category = text(req.query.category);
  const inCategory = category ? categoryIds(category) : null;
  const found = listedProducts.filter(
    (p) =>
      (!inCategory || inCategory.includes(p.category._id)) &&
      (req.query.sale !== "1" || p.compareAtPrice > 0) &&
      (!search || `${p.name} ${p.brand.name}`.toLowerCase().includes(search)),
  );
  const { rows, meta } = paged(req, found.toSorted(SORTS[text(req.query.sortBy)]));
  res.json({ products: rows.map(sent), ...meta });
});

catalogRouter.get("/products/:idOrSlug", (req, res) => {
  const product = productBySlug(req.params.idOrSlug);
  if (!product) throw new HttpError(404, "Product not found");
  const approved = reviews.filter((r) => r.productId === product._id && r.isApproved);
  res.json({ ...sent(product), reviews: approved });
});

catalogRouter.get("/categories", (req, res) => {
  const all = req.query.parent === "null" ? categories.filter((c) => !c.parent) : categories;
  const { rows, meta } = paged(req, all);
  const { pages, ...rest } = meta;
  res.json({ categories: rows, ...rest, totalPages: pages });
});

catalogRouter.get("/categories/tree", (_req, res) => {
  const aisles = categories.filter((c) => !c.parent);
  res.json(aisles.map((a) => ({ ...a, children: categories.filter((c) => c.parent === a._id) })));
});

catalogRouter.get("/brands", (req, res) => {
  const { rows, meta } = paged(req, brands);
  const productCount = (id: string) => listedProducts.filter((p) => p.brand._id === id).length;
  const { pages, ...rest } = meta;
  res.json({
    brands: rows.map((b) => ({ ...b, productCount: productCount(b._id) })),
    ...rest,
    totalPages: pages,
  });
});
