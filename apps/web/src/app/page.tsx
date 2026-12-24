import { categories, categoryIds, links, listedProducts } from "@beauty-bloom/sample-data";
import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";

const HERO = ["calendula-repair-balm", "rosehip-face-oil", "neroli-face-mist"];

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const current = categories.find((c) => c.slug === category);
  const ids = current ? categoryIds(current.slug) : null;
  const products = listedProducts.filter((p) => !ids || ids.includes(p.category._id));

  return (
    <div className="mx-auto max-w-6xl px-6">
      {!current && (
        <section className="mt-8 grid items-center gap-8 overflow-hidden rounded-hero bg-accent-soft p-8 md:grid-cols-2 md:p-12">
          <div>
            <h1 className="text-4xl font-bold leading-tight md:text-5xl">
              Botanical care, bottled in small batches
            </h1>
            <p className="mt-4 max-w-md text-ink-2">
              Four products on a typed sample data layer. Open one to see its pick of weights or
              sizes, its rating and its reviews.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#products"
                className="rounded-full bg-accent px-6 py-3 font-semibold text-on-accent hover:bg-accent-deep"
              >
                Shop the shelf
              </a>
              <a
                href={links.storefrontDemo}
                className="rounded-full border border-accent px-6 py-3 font-semibold text-accent hover:bg-surface"
              >
                Open the full store
              </a>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {HERO.map((slug) => (
              <Image
                key={slug}
                src={`/products/${slug}.webp`}
                alt=""
                width={300}
                height={300}
                loading="eager"
                className="aspect-3/4 w-full rounded-card bg-plate object-contain"
              />
            ))}
          </div>
        </section>
      )}

      <section id="products" className="scroll-mt-6 py-10">
        {current ? (
          <h1 className="text-3xl font-bold">{current.name}</h1>
        ) : (
          <h2 className="text-3xl font-bold">On the shelf</h2>
        )}
        <nav aria-label="Categories" className="mb-8 mt-4 flex flex-wrap gap-2 text-sm">
          <CategoryLink href="/" label="Everything" active={!current} />
          {categories.map((c) => (
            <CategoryLink
              key={c._id}
              href={`/?category=${c.slug}`}
              label={c.name}
              active={c.slug === category}
            />
          ))}
        </nav>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <ProductCard key={product._id} product={product} eager={index < 4} />
          ))}
        </div>
      </section>
    </div>
  );
}

function CategoryLink({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`rounded-full px-4 py-2 font-medium ${active ? "bg-accent text-on-accent" : "bg-chip hover:bg-accent-soft"}`}
    >
      {label}
    </Link>
  );
}
