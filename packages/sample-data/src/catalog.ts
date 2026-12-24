import { round2 } from "./rules.js";
import type { Brand, Category, Product, Ref, Review } from "./types.js";

export const categories: Category[] = [
  {
    _id: "0c1a0000-0000-7000-8000-00000000a001",
    name: "Skin Care",
    slug: "skin-care",
    parent: null,
    level: 0,
    order: 0,
    description: "Serums & Treatments · Toners & Mists",
    isActive: true,
  },
  {
    _id: "0c1a0000-0000-7000-8000-00000000a002",
    name: "Serums & Treatments",
    slug: "serums-and-treatments",
    parent: "0c1a0000-0000-7000-8000-00000000a001",
    level: 1,
    order: 0,
    description: "Oils, serums and overnight care",
    isActive: true,
  },
  {
    _id: "0c1a0000-0000-7000-8000-00000000a003",
    name: "Toners & Mists",
    slug: "toners-and-mists",
    parent: "0c1a0000-0000-7000-8000-00000000a001",
    level: 1,
    order: 1,
    description: "Light layers of water and botanicals",
    isActive: true,
  },
  {
    _id: "0c1a0000-0000-7000-8000-00000000b001",
    name: "Bath & Body",
    slug: "bath-and-body",
    parent: null,
    level: 0,
    order: 1,
    description: "Balms & Butters",
    isActive: true,
  },
  {
    _id: "0c1a0000-0000-7000-8000-00000000b002",
    name: "Balms & Butters",
    slug: "balms-and-butters",
    parent: "0c1a0000-0000-7000-8000-00000000b001",
    level: 1,
    order: 0,
    description: "Rich care for dry skin",
    isActive: true,
  },
];

export const brands: Brand[] = [
  {
    _id: "0b2a0000-0000-7000-8000-00000000c001",
    name: "Rossi Botanica",
    slug: "rossi-botanica",
    mono: "R",
    bio: "Small-batch botanical skincare: cold-pressed oils, balms and mists.",
    isFeatured: true,
    isActive: true,
  },
];

export const reviews: Review[] = [
  review("e001", "d001", "Ava", 5, "Three drops at night and my skin feels calm by morning."),
  review("e002", "d001", "Mina", 4, "Lovely oil. I wish the bottle were bigger."),
  review("e003", "d002", "Leo", 5, "The only balm that survives my winter commute."),
  review("e004", "d003", "Sara", 5, "Smells like orange blossom and sits well over make-up."),
  review("e005", "d004", "Noah", 4, "Thick, so a little goes a long way."),
  // Waiting for a moderator, so it does not count towards the rating.
  review("e006", "d003", "Tom", 1, "Has not arrived yet.", false),
];

function review(
  id: string,
  product: string,
  name: string,
  rating: Review["rating"],
  comment: string,
  isApproved = true,
): Review {
  return { _id: reviewId(id), productId: productId(product), name, rating, comment, isApproved };
}

function reviewId(end: string) {
  return `0e4a0000-0000-7000-8000-00000000${end}`;
}

function productId(end: string) {
  return `0d3a0000-0000-7000-8000-00000000${end}`;
}

function refTo(list: Array<Ref & { slug: string }>, slug: string): Ref {
  const found = list.find((item) => item.slug === slug);
  if (!found) throw new Error(`No record with the slug "${slug}"`);
  return { _id: found._id, name: found.name };
}

type Draft = Pick<
  Product,
  "name" | "slug" | "description" | "price" | "stock" | "unit" | "createdAt"
> &
  Partial<Product> & { id: string; section: string };

/** Fills in everything that is derived: references, the discount and the rating. */
function product({ id, section, ...draft }: Draft): Product {
  const _id = productId(id);
  const ratings = reviews.filter((r) => r.productId === _id && r.isApproved).map((r) => r.rating);
  const compareAtPrice = draft.compareAtPrice ?? 0;
  const image = `/products/${draft.slug}.webp`;
  return {
    tag: "",
    sellBy: "unit",
    baseWeightGrams: 1000,
    weightOptions: [],
    sizeOptions: [],
    approvalStatus: "approved",
    ...draft,
    _id,
    compareAtPrice,
    discountPercentage: compareAtPrice ? Math.round((1 - draft.price / compareAtPrice) * 100) : 0,
    averageRating: ratings.length
      ? round2(ratings.reduce<number>((sum, n) => sum + n, 0) / ratings.length)
      : 0,
    numReviews: ratings.length,
    image,
    images: [image],
    category: refTo(categories, section),
    brand: refTo(brands, "rossi-botanica"),
  };
}

export const products: Product[] = [
  product({
    id: "d001",
    section: "serums-and-treatments",
    name: "Cold-Pressed Rosehip Face Oil (30ml)",
    slug: "rosehip-face-oil",
    description:
      "Cold-pressed rosehip seed oil for dry, tired skin.\n\n## Highlights\n\n- One ingredient, pressed without heat\n- Sinks in without a greasy film\n\n## How to use\n\n1. Patch test first.\n2. Press three drops into clean skin at night.",
    price: 24,
    compareAtPrice: 30,
    stock: 40,
    unit: "30 ml",
    tag: "Best seller",
    createdAt: "2026-12-01T09:00:00.000Z",
  }),
  product({
    id: "d002",
    section: "balms-and-butters",
    name: "Calendula Repair Balm (50g)",
    slug: "calendula-repair-balm",
    description:
      "A rich calendula and shea balm for chapped hands, elbows and lips.\n\n## Highlights\n\n- Melts at skin temperature\n- No added fragrance\n\n## How to use\n\n1. Warm a little between your fingers.\n2. Press onto dry patches as often as you like.",
    price: 18,
    stock: 35,
    unit: "50 g",
    sizeOptions: ["Glass jar", "Travel tin"],
    createdAt: "2026-12-02T09:00:00.000Z",
  }),
  product({
    id: "d003",
    section: "toners-and-mists",
    name: "Neroli Hydrating Face Mist (100ml)",
    slug: "neroli-face-mist",
    description:
      "Orange-blossom water with aloe and glycerin.\n\n## Highlights\n\n- A fine, even mist\n- Works over make-up or before serum\n\n## How to use\n\n1. Close your eyes.\n2. Mist from an arm's length away.",
    price: 16,
    stock: 50,
    unit: "100 ml",
    tag: "New",
    createdAt: "2026-12-03T09:00:00.000Z",
  }),
  product({
    id: "d004",
    section: "balms-and-butters",
    name: "Lavender & Oat Body Butter",
    slug: "lavender-oat-body-butter",
    description:
      "Whipped shea with colloidal oat and lavender oil, sold by weight.\n\n## Highlights\n\n- Choose 100 g, 250 g or ½ kg\n- For dry, itchy skin\n\n## How to use\n\n1. Smooth over damp skin after a shower.",
    price: 22,
    stock: 25,
    unit: "per 200 g",
    sellBy: "weight",
    baseWeightGrams: 200,
    weightOptions: [100, 250, 500],
    createdAt: "2026-12-04T09:00:00.000Z",
  }),
  product({
    id: "d005",
    section: "serums-and-treatments",
    name: "Sea Buckthorn Night Elixir (15ml)",
    slug: "sea-buckthorn-night-elixir",
    description:
      "Sea buckthorn and squalane in a concentrated overnight elixir.\n\n## Good to know\n\nThis listing is waiting for the store's approval, so customers can't see it yet.",
    price: 29,
    stock: 12,
    unit: "15 ml",
    approvalStatus: "pending",
    createdAt: "2026-12-05T09:00:00.000Z",
  }),
];

/** What customers may see. A listing is hidden until the store approves it. */
export const listedProducts = products.filter((p) => p.approvalStatus === "approved");

export const productBySlug = (idOrSlug: string): Product | undefined =>
  listedProducts.find((p) => p.slug === idOrSlug || p._id === idOrSlug);

/** A category and everything under it. */
export function categoryIds(slug: string): string[] {
  const root = categories.find((c) => c.slug === slug);
  if (!root) return [];
  return [root._id, ...categories.filter((c) => c.parent === root._id).map((c) => c._id)];
}
