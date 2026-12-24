import type { Product } from "@beauty-bloom/sample-data";
import Image from "next/image";
import Link from "next/link";
import { Price, Rating } from "./price-and-rating";

export function ProductCard({ product, eager }: { product: Product; eager: boolean }) {
  return (
    <article className="group relative flex flex-col rounded-card border border-line bg-surface p-4 transition-shadow hover:shadow-lg">
      <div className="relative aspect-square overflow-hidden rounded-xl bg-plate">
        <Image
          src={product.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 260px, (min-width: 640px) 45vw, 90vw"
          loading={eager ? "eager" : "lazy"}
          className="object-contain p-2"
        />
      </div>
      {(product.discountPercentage > 0 || product.tag) && (
        <p className="absolute left-6 top-6 rounded-full bg-cta px-2.5 py-1 text-xs font-semibold text-on-cta">
          {product.discountPercentage > 0 ? `${product.discountPercentage}% off` : product.tag}
        </p>
      )}
      <p className="mt-4 text-xs font-medium text-caption">{product.brand.name}</p>
      <h3 className="mb-2 mt-1 font-semibold leading-snug">
        <Link
          href={`/product/${product.slug}`}
          className="after:absolute after:inset-0 after:rounded-card group-hover:text-accent"
        >
          {product.name}
        </Link>
      </h3>
      <div className="mt-auto space-y-1.5">
        <Rating product={product} />
        <Price product={product} />
      </div>
    </article>
  );
}
