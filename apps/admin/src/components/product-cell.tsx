import type { Product } from "@beauty-bloom/sample-data";
import Image from "next/image";

export function ProductCell({ product }: { product: Product }) {
  return (
    <span className="flex items-center gap-3">
      <Image
        src={product.image}
        alt=""
        width={44}
        height={44}
        className="size-11 rounded-control border border-line bg-plate object-contain"
      />
      <span className="font-medium">{product.name}</span>
    </span>
  );
}
