import React from "react";
import { cn } from "./cn.js";
import { Link } from "../lib/router.jsx";
import { EvidenceGrade } from "./EvidenceGrade.jsx";
import { CertGlyph } from "./TrustMarks.jsx";
import { categoryBySlug } from "../lib/data.js";

/**
 * ProductCard
 *
 * Text-forward, hairline-separated. No image tile, no shadow, no price sticker.
 * The card leads with the category and name, states the benefit, and closes
 * with the two things this brand competes on — evidence grade and third-party
 * marks — before the price. Marketing never comes before proof, even here.
 */
export function ProductCard({ product, className }) {
  const category = categoryBySlug(product.category);
  return (
    <Link
      href={`/product/${product.slug}`}
      className={cn(
        "group flex flex-col border-t border-rule pt-3 transition-colors hover:border-ink-900",
        className
      )}
    >
      <p className="font-body text-xs uppercase tracking-wider text-ink-500">
        {category?.name}
      </p>
      <h3 className="mt-2 font-display text-2xl leading-tight tracking-tight text-ink-900">
        {product.name}
      </h3>
      <p className="mt-2 font-body text-sm text-ink-700">{product.benefit}</p>

      <div className="mt-4 flex items-center gap-3">
        <EvidenceGrade grade={product.evidenceGrade} showLabel={false} />
        <span className="flex items-center gap-1">
          {product.certs.slice(0, 3).map((c) => (
            <CertGlyph key={c} cert={c} className="h-3 w-3 text-[7px]" />
          ))}
        </span>
      </div>

      <div className="mt-4 flex items-baseline justify-between border-t border-rule pt-3">
        <span className="font-body text-sm tabular-nums text-ink-900">
          ${product.price}
          <span className="text-ink-500"> · {product.count}</span>
        </span>
        <span className="font-body text-xs uppercase tracking-wide text-ink-900 underline decoration-rule decoration-1 underline-offset-4 group-hover:decoration-ink-900">
          View
        </span>
      </div>
    </Link>
  );
}

export default ProductCard;
