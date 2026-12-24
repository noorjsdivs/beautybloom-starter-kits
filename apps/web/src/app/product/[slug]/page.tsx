import { links, listedProducts, productBySlug, reviews } from "@beauty-bloom/sample-data";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PickOptions } from "@/components/pick-options";
import { Price, Rating } from "@/components/price-and-rating";

interface Props {
  params: Promise<{ slug: string }>;
}

export const generateStaticParams = () => listedProducts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = productBySlug((await params).slug);
  if (!product) return {};
  return { title: product.name, description: product.description.split("\n")[0] };
}

export default async function ProductPage({ params }: Props) {
  const product = productBySlug((await params).slug);
  if (!product) notFound();
  const [intro, ...sections] = product.description.split("\n\n## ");
  const approved = reviews.filter((r) => r.productId === product._id && r.isApproved);

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <Link href="/" className="text-sm font-medium text-accent hover:underline">
        Back to the shop
      </Link>
      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <div className="relative aspect-square self-start rounded-hero border border-line bg-plate">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 768px) 550px, 92vw"
            loading="eager"
            className="object-contain p-6"
          />
        </div>
        <div className="space-y-5">
          <div>
            <p className="font-medium text-caption">{product.brand.name}</p>
            <h1 className="mt-1 text-4xl font-bold leading-tight">{product.name}</h1>
          </div>
          <Rating product={product} />
          <Price product={product} large />
          <p className="text-ink-2">{intro}</p>
          <PickOptions product={product} />
          <div className="rounded-card bg-panel p-5 text-on-panel">
            <p>
              The basket, checkout and payments are in the full version. Try them on the live store.
            </p>
            <a
              href={links.storefrontDemo}
              className="mt-3 inline-block rounded-full bg-cta px-5 py-2.5 font-semibold text-on-cta hover:bg-cta-hover"
            >
              Open the live store
            </a>
          </div>
          {sections.map((section) => {
            const [title, , ...lines] = section.split("\n");
            return (
              <section key={title}>
                <h2 className="text-xl font-semibold">{title}</h2>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-ink-2">
                  {lines.map((line) => (
                    <li key={line}>{line.replace(/^(- |\d+\. )/, "")}</li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
      <section className="mt-14">
        <h2 className="text-2xl font-bold">Reviews</h2>
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {approved.map((review) => (
            <li key={review._id} className="rounded-card border border-line bg-surface p-5">
              <p className="font-semibold">
                {review.name}, {review.rating} out of 5
              </p>
              <p className="mt-1 text-ink-2">{review.comment}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
