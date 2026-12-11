import type { Metadata } from "next";
import Link from "next/link";
import { getAllArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const GUIDES_PER_PAGE = 50;

export const metadata: Metadata = {
  title: "All Guitar Case & Gig Bag Comparisons Directory",
  description: `Browse all verified hardshell case, ATA flight case, and padded gig bag comparisons published on ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/guides/` },
};

export default function GuidesDirectoryPage() {
  const transactional = getAllArticleIndex().filter((a) => a.type === "transactional");
  const totalPages = Math.max(1, Math.ceil(transactional.length / GUIDES_PER_PAGE));
  const slice = transactional.slice(0, GUIDES_PER_PAGE);

  return (
    <div className="wrap py-10">
      <h1 className="font-display text-3xl font-extrabold text-[#111c26] sm:text-4xl">
        All Guitar Case &amp; Gig Bag Buying Guides ({transactional.length})
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-[#4b5c6b]">
        Static crawlable index of every model-specific and dimension-verified case comparison.
        Filter by body type using our 10 silos below or browse page by page.
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {CLUSTERS.map((c) => (
          <Link
            key={c.id}
            href={`/category/${c.id}/`}
            className="rounded-full border border-[#dcd8cf] bg-white px-3.5 py-1.5 text-xs font-bold text-[#111c26] hover:border-[#d97706] hover:text-[#d97706]"
          >
            {c.shortName}
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {slice.map((art) => (
          <Link
            key={art.slug}
            href={`/${art.slug}/`}
            className="card spot group flex flex-col overflow-hidden"
          >
            {art.requiresImage && art.image && (
              <div className="aspect-[3/2] w-full overflow-hidden bg-[#0b1118]">
                <img
                  src={art.image}
                  alt={art.imageAlt || art.title}
                  width={art.imageWidth || 840}
                  height={art.imageHeight || 560}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            )}
            <div className="flex flex-1 flex-col p-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#b45309]">
                Case Fit Comparison
              </span>
              <h2 className="mt-1 font-display text-base font-bold text-[#111c26] group-hover:text-[#d97706]">
                {art.title}
              </h2>
              <p className="mt-1.5 line-clamp-2 text-xs text-[#4b5c6b]">{art.metaDescription}</p>
            </div>
          </Link>
        ))}
      </div>

      {totalPages > 1 && (
        <nav aria-label="Guides pagination" className="mt-10 flex flex-wrap justify-center gap-1.5">
          <span className="rounded-lg bg-[#0b1118] px-3 py-1.5 text-xs font-bold text-white">
            1
          </span>
          {Array.from({ length: totalPages - 1 }, (_, i) => i + 2).map((p) => (
            <Link
              key={p}
              href={`/guides/page/${p}/`}
              className="rounded-lg border border-[#dcd8cf] bg-white px-3 py-1.5 text-xs font-bold text-[#111c26] hover:border-[#d97706]"
            >
              {p}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
