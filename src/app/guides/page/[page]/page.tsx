import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllArticleIndex } from "@/lib/articles";
import { SITE_URL } from "@/lib/site";

const GUIDES_PER_PAGE = 50;

export const dynamicParams = false;

export function generateStaticParams() {
  const count = getAllArticleIndex().filter((a) => a.type === "transactional").length;
  const totalPages = Math.max(1, Math.ceil(count / GUIDES_PER_PAGE));
  const out: { page: string }[] = [];
  for (let p = 2; p <= totalPages; p++) {
    out.push({ page: String(p) });
  }
  return out;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  return {
    title: `Guitar Case & Gig Bag Comparisons — Page ${page}`,
    description: `Page ${page} of verified guitar case and gig bag fit comparisons on GuitarCaseFitGuide.com.`,
    alternates: { canonical: `${SITE_URL}/guides/page/${page}/` },
  };
}

export default async function GuidesPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page: pageParam } = await params;
  const pageNum = Number(pageParam);
  if (!Number.isInteger(pageNum) || pageNum < 2) notFound();

  const transactional = getAllArticleIndex().filter((a) => a.type === "transactional");
  const totalPages = Math.max(1, Math.ceil(transactional.length / GUIDES_PER_PAGE));
  if (pageNum > totalPages) notFound();

  const start = (pageNum - 1) * GUIDES_PER_PAGE;
  const slice = transactional.slice(start, start + GUIDES_PER_PAGE);

  return (
    <div className="wrap py-10">
      <h1 className="font-display text-3xl font-extrabold text-[#111c26]">
        Guitar Case &amp; Gig Bag Buying Guides — Page {pageNum} of {totalPages}
      </h1>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {slice.map((art) => (
          <Link key={art.slug} href={`/${art.slug}/`} className="card group flex flex-col p-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#b45309]">
              Case Fit Comparison
            </span>
            <h2 className="mt-1 font-display text-base font-bold text-[#111c26] group-hover:text-[#d97706]">
              {art.title}
            </h2>
            <p className="mt-1.5 line-clamp-2 text-xs text-[#4b5c6b]">{art.metaDescription}</p>
          </Link>
        ))}
      </div>

      <nav aria-label="Guides pagination" className="mt-10 flex flex-wrap justify-center gap-1.5">
        <Link
          href="/guides/"
          className="rounded-lg border border-[#dcd8cf] bg-white px-3 py-1.5 text-xs font-bold text-[#111c26] hover:border-[#d97706]"
        >
          1
        </Link>
        {Array.from({ length: totalPages - 1 }, (_, i) => i + 2).map((p) =>
          p === pageNum ? (
            <span
              key={p}
              className="rounded-lg bg-[#0b1118] px-3 py-1.5 text-xs font-bold text-white"
            >
              {p}
            </span>
          ) : (
            <Link
              key={p}
              href={`/guides/page/${p}/`}
              className="rounded-lg border border-[#dcd8cf] bg-white px-3 py-1.5 text-xs font-bold text-[#111c26] hover:border-[#d97706]"
            >
              {p}
            </Link>
          )
        )}
      </nav>
    </div>
  );
}
