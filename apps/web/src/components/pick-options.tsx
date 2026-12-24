"use client";

import { formatGrams, money, type Product, pickPrice } from "@beauty-bloom/sample-data";
import { useState } from "react";

/** A weighed product changes its price with the pick. A size is only a label. */
export function PickOptions({ product }: { product: Product }) {
  const weighed = product.sellBy === "weight";
  const options = weighed ? product.weightOptions : product.sizeOptions;
  const [picked, setPicked] = useState<number | string | undefined>(options[0]);
  if (options.length === 0) return null;

  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold">{weighed ? "Weight" : "Packaging"}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label
            key={option}
            className="cursor-pointer rounded-control border border-line bg-surface px-4 py-2.5 text-sm hover:border-accent has-checked:border-accent has-checked:bg-accent-soft has-focus-visible:outline-2 has-focus-visible:outline-accent"
          >
            <input
              type="radio"
              name="pick"
              className="sr-only"
              checked={picked === option}
              onChange={() => setPicked(option)}
            />
            <span className="font-semibold">
              {typeof option === "number" ? formatGrams(option) : option}
            </span>
            {typeof option === "number" && (
              <span className="ml-2 tabular-nums text-ink-3">
                {money(pickPrice(product, { weightGrams: option }))}
              </span>
            )}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
