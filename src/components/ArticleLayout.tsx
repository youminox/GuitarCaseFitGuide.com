import Link from "next/link";
import {
  type ArticleData,
  type ArticleIndexEntry,
  slugifyHeading,
} from "@/lib/articles";
import { getClusterAmazonProduct } from "@/lib/amazon";
import { getClusterById, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import ReadingProgress from "@/components/ReadingProgress";

interface ArticleLayoutProps {
  article: ArticleData;
  relatedArticles: ArticleIndexEntry[];
}

export default function ArticleLayout({ article, relatedArticles }: ArticleLayoutProps) {
  const cluster = getClusterById(article.cluster);
  const clusterName = cluster?.name || "Guitar Case Compatibility";
  const clusterProduct = getClusterAmazonProduct(article.cluster);
  const isTransactional = article.type === "transactional";
  const hasRealPhoto = Boolean(isTransactional && article.requiresImage && article.image);
  const canonicalUrl = `${SITE_URL}/${article.slug}/`;

  const tocItems: { id: string; label: string }[] = [];
  if (isTransactional && article.comparisonTable) {
    tocItems.push({ id: "quick-comparison", label: "Quick Fit & Dimensions Comparison" });
  }
  if (isTransactional && article.products && article.products.length > 0) {
    tocItems.push({ id: "case-evaluations", label: "Case & Gig Bag Fit Evaluations" });
  }
  for (const sec of article.sections) {
    const id = sec.id || slugifyHeading(sec.heading);
    tocItems.push({ id, label: sec.heading });
  }
  if (isTransactional && article.buyersGuide) {
    tocItems.push({ id: "buyers-guide", label: article.buyersGuide.heading });
  }
  if (article.faqs && article.faqs.length > 0) {
    tocItems.push({ id: "faqs", label: "Frequently Asked Questions" });
  }

  // Valid, spam-free JSON-LD (STRICTLY NO fabricated AggregateRating)
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: clusterName,
        item: `${SITE_URL}/category/${article.cluster}/`,
      },
      { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
    ],
  };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    mainEntityOfPage: canonicalUrl,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      "@type": "Organization",
      name: `${SITE_NAME} Fit Verification Team`,
      url: `${SITE_URL}/about/`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
    ...(hasRealPhoto && article.image ? { image: [`${SITE_URL}${article.image}`] } : {}),
  };

  const faqJsonLd =
    article.faqs && article.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.answer,
            },
          })),
        }
      : null;

  const itemListJsonLd =
    isTransactional && article.products && article.products.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: article.title,
          itemListElement: article.products.map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: p.name,
            description: p.bestFor,
          })),
        }
      : null;

  return (
    <>
      <ReadingProgress />
      <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
        />
        {faqJsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
          />
        )}
        {itemListJsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
          />
        )}

        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-[#4b5c6b]">
          <Link href="/" className="hover:text-[#d97706]">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href={`/category/${article.cluster}/`} className="hover:text-[#d97706]">
            {cluster?.shortName || clusterName}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-[#111c26]">{article.title}</span>
        </nav>

        {/* Affiliate Transparency Notice Near Top */}
        <div className="mb-6 rounded-xl border border-[#dcd8cf] bg-white px-4 py-2.5 text-xs text-[#4b5c6b]">
          <strong className="text-[#111c26]">Affiliate &amp; Fit Verification Notice:</strong>{" "}
          {SITE_DOMAIN} distinguishes <em>Manufacturer-Confirmed Fits</em> from{" "}
          <em>Dimensional Matches</em> using OEM cavity specs. Purchasing via our Amazon links may
          earn us a commission at no extra cost to you.{" "}
          <Link href="/about/#methodology" className="font-semibold text-[#b45309] underline">
            How we verify case fit
          </Link>
          .
        </div>

        {/* TEMPLATE HEADER: Variant A (Real <100 KB Photo) vs Variant B (Clean Luthier Typographic Blueprint — ZERO img tags) */}
        <header
          className={`rounded-3xl border p-6 sm:p-8 ${
            hasRealPhoto
              ? "border-[#dcd8cf] bg-white shadow-sm"
              : "border-[#223142] bg-gradient-to-br from-[#0b1118] via-[#131e2b] to-[#24160e] text-white shadow-md"
          }`}
        >
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <Link
              href={`/category/${article.cluster}/`}
              className={`rounded-full px-3 py-1 transition-colors ${
                hasRealPhoto
                  ? "bg-[#fef3c7] text-[#92400e] hover:bg-[#fde68a]"
                  : "bg-white/10 text-[#fbbf24] hover:bg-white/20"
              }`}
            >
              {cluster?.shortName || clusterName}
            </Link>
            <span
              className={`rounded-full px-3 py-1 ${
                hasRealPhoto
                  ? "bg-[#d1fae5] text-[#065f46]"
                  : "bg-[#10b981]/20 text-[#6ee7b7]"
              }`}
            >
              {isTransactional ? "Buying Guide & Fit Comparison" : "Measurement & Fit Guide"}
            </span>
            <span className={hasRealPhoto ? "text-[#4b5c6b]" : "text-slate-300"}>
              Updated {article.updatedAt} · {article.readTime}
            </span>
          </div>

          <h1
            className={`mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl ${
              hasRealPhoto ? "text-[#111c26]" : "text-white"
            }`}
          >
            {article.title}
          </h1>

          {/* Instrument Spec Strip */}
          {article.fitSpecBadge && (
            <div
              className={`mt-5 grid gap-2.5 rounded-2xl border p-4 text-xs sm:grid-cols-3 ${
                hasRealPhoto
                  ? "border-[#dcd8cf] bg-[#f8f7f4] text-[#111c26]"
                  : "border-white/15 bg-white/8 text-slate-100"
              }`}
            >
              <div>
                <div className={`text-[10px] font-bold uppercase tracking-wider ${hasRealPhoto ? "text-[#b45309]" : "text-[#fbbf24]"}`}>
                  Target Instrument
                </div>
                <div className="mt-0.5 font-semibold">{article.fitSpecBadge.targetInstrument}</div>
              </div>
              <div>
                <div className={`text-[10px] font-bold uppercase tracking-wider ${hasRealPhoto ? "text-[#059669]" : "text-[#34d399]"}`}>
                  Fit Verification Level
                </div>
                <div className="mt-0.5 font-semibold">{article.fitSpecBadge.fitClassification}</div>
              </div>
              <div>
                <div className={`text-[10px] font-bold uppercase tracking-wider ${hasRealPhoto ? "text-[#0284c7]" : "text-[#38bdf8]"}`}>
                  Key Dimensions
                </div>
                <div className="mt-0.5 font-mono text-[11px] font-semibold">
                  {article.fitSpecBadge.keyDimensions}
                </div>
              </div>
            </div>
          )}

          {/* ONLY renders <img> on the exact 20 flagship transactional articles with verified local <100 KB WebP */}
          {hasRealPhoto && article.image && (
            <figure className="mt-6 overflow-hidden rounded-2xl border border-[#dcd8cf] bg-[#0b1118]">
              <img
                src={article.image}
                alt={article.imageAlt || article.title}
                width={article.imageWidth || 840}
                height={article.imageHeight || 560}
                decoding="async"
                className="h-auto w-full object-cover"
              />
            </figure>
          )}
        </header>

        {/* Quick Fit Verdict / Featured Snippet Direct Answer */}
        <section className="mt-7 rounded-2xl border-l-4 border-[#10b981] bg-white p-5 shadow-xs sm:p-6">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#059669]">
            {isTransactional ? "Quick Fit Verdict — Does Your Guitar Fit Here?" : "Direct Fit Answer"}
          </p>
          <p className="mt-2 text-base leading-relaxed text-[#111c26]">{article.directAnswer}</p>
        </section>

        {/* Table of Contents (Jump Links) */}
        {tocItems.length > 0 && (
          <nav
            aria-label="Table of Contents"
            className="mt-6 rounded-2xl border border-[#dcd8cf] bg-white p-5"
          >
            <p className="font-display text-xs font-extrabold uppercase tracking-wider text-[#4b5c6b]">
              On This Page
            </p>
            <ol className="mt-2.5 grid gap-1.5 text-sm sm:grid-cols-2">
              {tocItems.map((item, idx) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="inline-flex items-baseline gap-2 font-medium text-[#111c26] hover:text-[#d97706] hover:underline"
                  >
                    <span className="font-mono text-xs text-[#94a3b8]">0{idx + 1}.</span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* Transactional Above-the-Fold Quick Comparison Table */}
        {isTransactional && article.comparisonTable && (
          <section id="quick-comparison" className="mt-8">
            <h2 className="font-display text-2xl font-extrabold text-[#111c26]">
              Quick Fit &amp; Interior Dimensions Comparison
            </h2>
            <div className="mt-3 overflow-x-auto rounded-2xl border border-[#dcd8cf] bg-white shadow-xs">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#f1efe9] text-[#111c26]">
                    {article.comparisonTable.headers.map((h) => (
                      <th key={h} className="px-4 py-3 font-display font-bold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {article.comparisonTable.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="border-t border-[#e5e2da] hover:bg-[#faf9f6]">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-4 py-3 ${cIdx === 0 ? "font-bold text-[#111c26]" : "text-[#2f4152]"}`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              {article.comparisonTable.caption && (
                <p className="border-t border-[#e5e2da] bg-[#faf9f6] px-4 py-2 text-[11px] text-[#4b5c6b]">
                  {article.comparisonTable.caption}
                </p>
              )}
            </div>
          </section>
        )}

        {/* Transactional Case/Gig Bag Evaluations */}
        {isTransactional && article.products && article.products.length > 0 && (
          <section id="case-evaluations" className="mt-10 space-y-6">
            <h2 className="font-display text-2xl font-extrabold text-[#111c26]">
              Detailed Case &amp; Gig Bag Fit Reviews
            </h2>
            {article.products.map((prod, idx) => {
              const isConfirmed = prod.fitStatus === "Manufacturer-Confirmed Fit";
              return (
                <div
                  key={prod.name}
                  className="card spot rounded-2xl border border-[#dcd8cf] bg-white p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#0b1118] px-2.5 py-0.5 font-mono text-xs font-bold text-[#fbbf24]">
                        #{idx + 1}
                      </span>
                      {prod.badge && (
                        <span className="rounded-full bg-[#fef3c7] px-3 py-0.5 text-[11px] font-bold text-[#92400e]">
                          {prod.badge}
                        </span>
                      )}
                      <span
                        className={`rounded-full px-3 py-0.5 text-[11px] font-bold ${
                          isConfirmed
                            ? "bg-[#d1fae5] text-[#065f46]"
                            : "bg-[#e0f2fe] text-[#075985]"
                        }`}
                      >
                        {isConfirmed ? "✓ " : "≈ "}
                        {prod.fitStatus}
                      </span>
                    </div>
                    {prod.priceRange && (
                      <span className="font-display text-sm font-extrabold text-[#111c26]">
                        {prod.priceRange}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-xl font-extrabold text-[#111c26]">
                    {prod.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#4b5c6b]">
                    Best For: <span className="text-[#111c26]">{prod.bestFor}</span>
                  </p>
                  <p className="mt-2 inline-block rounded-lg bg-[#f1efe9] px-3 py-1 font-mono text-xs font-semibold text-[#111c26]">
                    Interior Cavity: {prod.interiorDims}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#243442]">{prod.analysis}</p>

                  {prod.keySpecs && prod.keySpecs.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {prod.keySpecs.map((spec) => (
                        <span
                          key={spec}
                          className="rounded-lg border border-[#e5e2da] bg-[#faf9f6] px-2.5 py-1 text-xs font-medium text-[#2f4152]"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5 text-xs">
                      <p className="font-display font-bold uppercase tracking-wider text-emerald-800">
                        Fit Strengths
                      </p>
                      <ul className="mt-2 space-y-1 text-emerald-950">
                        {prod.pros.map((pr) => (
                          <li key={pr}>+ {pr}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-3.5 text-xs">
                      <p className="font-display font-bold uppercase tracking-wider text-rose-800">
                        Limitations to Watch
                      </p>
                      <ul className="mt-2 space-y-1 text-rose-950">
                        {prod.cons.map((co) => (
                          <li key={co}>− {co}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#ece8df] pt-4">
                    <span className="text-[11px] text-[#64748b]">
                      Auto-routes to Amazon.com (US) or Amazon.es (Spain/EU)
                    </span>
                    <AmazonButton
                      queryUS={prod.queryUS}
                      queryES={prod.queryES}
                      asinUS={prod.asinUS}
                      asinES={prod.asinES}
                      label="Check Availability on Amazon"
                    />
                  </div>
                </div>
              );
            })}
          </section>
        )}

        {/* Main Editorial Sections */}
        <div className="prose-gcfg mt-8">
          {article.sections.map((sec, idx) => {
            const secId = sec.id || slugifyHeading(sec.heading);
            return (
              <section key={secId} id={secId}>
                <h2>{sec.heading}</h2>
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="my-4 space-y-2 pl-0">
                    {sec.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#243442]">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#d97706]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {sec.table && (
                  <figure className="my-6 overflow-x-auto rounded-2xl border border-[#dcd8cf] bg-white">
                    <table>
                      <thead>
                        <tr>
                          {sec.table.headers.map((h) => (
                            <th key={h}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {sec.table.rows.map((r, rIdx) => (
                          <tr key={rIdx}>
                            {r.map((cell, cIdx) => (
                              <td key={cIdx}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {sec.table.caption && (
                      <figcaption className="border-t border-[#e5e2da] bg-[#faf9f6] px-4 py-2 text-xs text-[#4b5c6b]">
                        {sec.table.caption}
                      </figcaption>
                    )}
                  </figure>
                )}
                {sec.callout && (
                  <aside className="my-6 rounded-2xl border border-amber-300/70 bg-amber-50/80 p-5 text-sm text-[#3f2c0b]">
                    <p className="!mb-1 text-xs font-extrabold uppercase tracking-wider text-[#b45309]">
                      {sec.callout.label}
                    </p>
                    <p className="!mb-0 leading-relaxed">{sec.callout.text}</p>
                  </aside>
                )}
                {/* Inject contextual Amazon Product Card in every informational article (after section 2) */}
                {!isTransactional && idx === 1 && <AmazonProductCard product={clusterProduct} />}
              </section>
            );
          })}
        </div>

        {/* Fallback Amazon card if informational article has < 2 sections */}
        {!isTransactional && article.sections.length < 2 && (
          <AmazonProductCard product={clusterProduct} />
        )}

        {/* Transactional Buyer's Guide */}
        {isTransactional && article.buyersGuide && (
          <section
            id="buyers-guide"
            className="mt-10 rounded-3xl border border-[#dcd8cf] bg-white p-6 sm:p-8"
          >
            <span className="eyebrow">Buying Criteria &amp; Fit Checklist</span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#111c26]">
              {article.buyersGuide.heading}
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#243442]">
              {article.buyersGuide.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </section>
        )}

        {/* FAQs */}
        {article.faqs && article.faqs.length > 0 && (
          <section id="faqs" className="mt-10">
            <span className="eyebrow">Common Fit Questions</span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#111c26]">
              Frequently Asked Questions
            </h2>
            <div className="mt-4 space-y-3">
              {article.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-2xl border border-[#dcd8cf] bg-white p-5 open:shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-[#111c26]">
                    <span>{faq.question}</span>
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#f1efe9] text-[#111c26] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[#3a4b5c]">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* E-E-A-T Editorial Verification Box */}
        <section className="mt-10 rounded-2xl border border-[#dcd8cf] bg-[#f1efe9]/70 p-5 text-xs leading-relaxed text-[#3a4b5c]">
          <p className="font-display text-sm font-extrabold text-[#111c26]">
            Verified by the {SITE_NAME} Fit Engineering Desk
          </p>
          <p className="mt-1.5">
            Every interior cavity measurement on {SITE_DOMAIN} is cross-checked against manufacturer
            specification sheets (Gator, SKB, MONO, Fender, Gibson, Crossrock, Taylor, Martin,
            Cordoba) and standard luthier tolerances. Read our full{" "}
            <Link href="/about/#methodology" className="font-bold text-[#b45309] underline">
              Fit Verification Methodology
            </Link>{" "}
            or double-check your guitar in the{" "}
            <Link href="/#finder" className="font-bold text-[#059669] underline">
              Interactive Guitar Case Fit Finder
            </Link>
            .
          </p>
        </section>

        {/* Related Cluster Articles (Zero Orphan Pages Interlinking) */}
        {relatedArticles.length > 0 && (
          <section className="mt-10">
            <h2 className="font-display text-xl font-extrabold text-[#111c26]">
              Related Fit Guides in {cluster?.shortName || clusterName}
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/${rel.slug}/`}
                  className="card spot group flex flex-col p-4"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#b45309]">
                    {rel.type === "transactional" ? "Case Comparison" : "Measurement & Fit Guide"}
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold text-[#111c26] group-hover:text-[#d97706]">
                    {rel.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs text-[#4b5c6b]">{rel.metaDescription}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
