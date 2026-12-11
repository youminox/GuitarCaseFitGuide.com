"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonProductRecommendation,
  type AmazonStoreRegion,
} from "@/lib/amazon";

interface AmazonProductCardProps {
  product: AmazonProductRecommendation;
  compact?: boolean;
}

export default function AmazonProductCard({ product, compact = false }: AmazonProductCardProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const href = buildAmazonUrl(product, region);
  const isConfirmed = product.fitStatus === "Manufacturer-Confirmed Fit";

  return (
    <aside className="card spot my-6 overflow-hidden border-[#d4cfc4] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-full bg-[#fef3c7] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#92400e]">
            {product.badge}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold ${
              isConfirmed
                ? "bg-[#d1fae5] text-[#065f46]"
                : "bg-[#e0f2fe] text-[#075985]"
            }`}
          >
            <span aria-hidden="true">{isConfirmed ? "✓" : "≈"}</span>
            {product.fitStatus}
          </span>
        </div>
        <div className="flex items-center gap-1 rounded-full border border-[#e2e8f0] bg-[#f8fafc] p-0.5 text-[10px] font-bold">
          <button
            type="button"
            onClick={() => setRegion("US")}
            className={`rounded-full px-2 py-0.5 transition-colors ${
              region === "US" ? "bg-[#0b1118] text-white" : "text-[#475569] hover:text-[#0b1118]"
            }`}
          >
            US
          </button>
          <button
            type="button"
            onClick={() => setRegion("ES")}
            className={`rounded-full px-2 py-0.5 transition-colors ${
              region === "ES" ? "bg-[#0b1118] text-white" : "text-[#475569] hover:text-[#0b1118]"
            }`}
          >
            ES
          </button>
        </div>
      </div>

      <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-lg font-extrabold text-[#111c26] sm:text-xl">
            {product.title}
          </h3>
          <p className="mt-1 text-sm text-[#4b5c6b]">{product.subtitle}</p>
          <p className="mt-2 inline-block rounded-lg bg-[#f1efe9] px-2.5 py-1 font-mono text-xs font-semibold text-[#111c26]">
            Interior Cavity: {product.interiorSummary}
          </p>
          {!compact && (
            <ul className="mt-3 space-y-1.5 text-sm text-[#243442]">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <span className="mt-1 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#10b981]" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
          <span className="font-display text-lg font-extrabold text-[#111c26]">
            {product.priceRange}
          </span>
          <a
            href={href}
            target="_blank"
            rel="nofollow sponsored"
            data-magnetic
            className="btn btn-amber shine text-xs sm:text-sm"
          >
            <span>{product.ctaLabel}</span>
            <span className="rounded-full bg-black/15 px-2 py-0.5 text-[10px] font-extrabold">
              {region === "ES" ? "ES" : "US"}
            </span>
            <span aria-hidden="true">↗</span>
          </a>
          <span className="text-[10px] text-[#64748b]">
            Affiliate link · {region === "ES" ? "amazon.es" : "amazon.com"}
          </span>
        </div>
      </div>
    </aside>
  );
}
