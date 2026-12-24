/** The shapes the full API sends, cut down to the fields this kit shows. */

/** `unit` products are counted. `weight` products are priced per `baseWeightGrams`. */
export type SellBy = "unit" | "weight";

export type ApprovalStatus = "approved" | "pending" | "rejected";

export interface Ref {
  _id: string;
  name: string;
}

/** A two-level tree: an aisle (`parent: null`) holds sections. */
export interface Category {
  _id: string;
  name: string;
  slug: string;
  parent: string | null;
  level: 0 | 1;
  order: number;
  description: string;
  isActive: boolean;
}

export interface Brand {
  _id: string;
  name: string;
  slug: string;
  mono: string;
  bio: string;
  isFeatured: boolean;
  isActive: boolean;
}

export interface Product {
  _id: string;
  name: string;
  slug: string;
  /** Markdown: an opening paragraph, then `##` sections. */
  description: string;
  /** What the customer pays, in USD. */
  price: number;
  /** The former price, or 0 when the product is not on sale. */
  compareAtPrice: number;
  discountPercentage: number;
  /** Counted in units, or in base weights for a weighed product. */
  stock: number;
  unit: string;
  tag: string;
  sellBy: SellBy;
  baseWeightGrams: number;
  weightOptions: number[];
  /** Labels only: every size costs the same. */
  sizeOptions: string[];
  /** Derived from the approved reviews, never typed in. */
  averageRating: number;
  numReviews: number;
  image: string;
  images: string[];
  category: Ref;
  brand: Ref;
  approvalStatus: ApprovalStatus;
  createdAt: string;
}

export interface Review {
  _id: string;
  productId: string;
  name: string;
  rating: 1 | 2 | 3 | 4 | 5;
  comment: string;
  isApproved: boolean;
}

/** What the customer picked. An order line is a product and a pick. */
export interface Pick {
  weightGrams?: number;
  size?: string;
}

export interface OrderLine extends Pick {
  productId: string;
  name: string;
  /** The price of one pick, as it was when the order was placed. */
  price: number;
  quantity: number;
  /** What the line takes off the shelf. */
  stockUnits: number;
}

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "packed"
  | "out_for_delivery"
  | "delivered"
  | "completed"
  | "cancelled"
  | "returned";

export interface Order {
  _id: string;
  customer: string;
  items: OrderLine[];
  subtotal: number;
  delivery: number;
  tax: number;
  total: number;
  status: OrderStatus;
  paymentMethod: "stripe" | "cod";
  paymentStatus: "pending" | "cod_collected" | "paid" | "refunded";
  createdAt: string;
}

export interface Seller {
  _id: string;
  storeName: string;
  slug: string;
  brandId: string;
  status: "pending" | "active" | "rejected" | "terminated";
  /** Percent of each sale the store keeps. */
  commissionRate: number;
  /** Money the store has released to the seller. */
  dispatched: number;
  withdrawn: number;
  requested: number;
}
