import { money, type Product } from "@beauty-bloom/sample-data";
import { Star } from "lucide-react";

/** The one place a price is drawn. */
export function Price({ product, large = false }: { product: Product; large?: boolean }) {
  return (
    <p className="flex flex-wrap items-baseline gap-x-2 tabular-nums">
      <span className={`font-semibold text-accent ${large ? "text-3xl" : "text-lg"}`}>
        {money(product.price)}
      </span>
      {product.compareAtPrice > 0 && (
        <>
          <span className="sr-only">Former price</span>
          <s className="text-sm text-ink-3">{money(product.compareAtPrice)}</s>
        </>
      )}
      {product.sellBy === "weight" && <span className="text-sm text-ink-3">{product.unit}</span>}
    </p>
  );
}

/** The one place a rating is drawn. */
export function Rating({ product }: { product: Product }) {
  if (product.numReviews === 0) return <p className="text-sm text-ink-3">No reviews yet</p>;
  return (
    <p className="flex items-center gap-1.5 text-sm text-ink-2">
      <Star className="size-4 fill-star text-star" aria-hidden="true" />
      <span>
        {product.averageRating.toFixed(1)} <span className="sr-only">out of 5, reviews:</span> (
        {product.numReviews})
      </span>
    </p>
  );
}
