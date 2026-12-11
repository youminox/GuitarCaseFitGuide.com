import Link from "next/link";
import GuitarCaseFitFinder from "@/components/GuitarCaseFitFinder";
import GuitarMeasureDiagram from "@/components/GuitarMeasureDiagram";
import SplitHeading from "@/components/SplitHeading";
import AmazonProductCard from "@/components/AmazonProductCard";
import { GUITAR_CASE_CATALOG } from "@/lib/amazon";
import {
  getAllArticleIndex,
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

const TICKER_ROW_1 = [
  "Gator GTSA-GTRELEC · 40.2\" Electric Cavity",
  "Gator GTSA-GTRLPS · 17° Angled Headstock Cradle",
  "SKB 1SKB-66 · Strat & Tele Molded TSA",
  "MONO M80 Vertigo · Automatic Headlock Suspension",
  "Gator GTSA-GTR335 · 16.5\" Semi-Hollow Bout",
  "SKB 1SKB-18 · 16.0\" Dreadnought Acoustic",
  "SKB 1SKB-000 · Zero-Rattle OM / 000 Fit",
  "Gator GTSA-GTRBASS · 48.0\" Long-Scale Bass",
];

const TICKER_ROW_2 = [
  "Manufacturer-Confirmed vs Dimensional Match",
  "Paper-Slide Angled Headstock Clearance Test",
  "5-Point Inch & Millimeter Measurement Specs",
  "Molded ABS vs Rectangular Wood vs Hybrid Gig Bag",
  "ATA 300 Airline Gate-Check & FAA Carry-On Rules",
  "Two-Way 45–55% RH Case Humidity Control",
  "Exact Answers to: Does My Guitar Fit Here?",
];

const HOME_FAQS = [
  {
    q: "What is the difference between a Manufacturer-Confirmed Fit and a Dimensional Match?",
    a: "A Manufacturer-Confirmed Fit means the case maker explicitly engineered or tested the molded cavity for your specific guitar model (for example, a Fender Deluxe Molded Strat/Tele case or Gator GTSA-GTRLPS for Les Pauls). A Dimensional Match means your instrument's overall length, upper bout, lower bout, and body depth clear the case's interior specs—which works reliably in rectangular wood cases and hybrid gig bags, but still requires checking horn contours and neck-cradle elevation in form-fitted molded cases.",
  },
  {
    q: "How do I measure my guitar accurately before buying a hardshell case?",
    a: "Measure five points with a rigid tape measure: (1) overall length from strap button to headstock tip, (2) body length from strap button to neck heel, (3) lower bout width at the widest curve, (4) upper bout width, and (5) maximum body depth measured flat on a table to the tallest bridge saddle, carved archtop crown, or folded Bigsby vibrato arm. Compare against interior cavity specs targeting +0.25\" to +0.60\" of plush tolerance.",
  },
  {
    q: "When is a padded hybrid gig bag better than a hardshell guitar case?",
    a: "A 20–30 mm multi-density EVA hybrid gig bag (such as MONO M80 Vertigo or Gator Pro-Go) with an internal neck-suspension block beats a cheap plywood hardshell for daily city commuting, stairs, subway transit, studio sessions, and FAA cabin overhead bins. Choose a molded ATA/TSA hardshell whenever checking baggage on flights, stacking gear in tour vans, or controlling winter humidity on solid-wood acoustics.",
  },
  {
    q: "Why do Gibson Les Paul and SG guitars crack headstocks inside standard flat cases?",
    a: "Gibson and Epiphone guitars use a 14° to 17° back-angled headstock. Inside a flat-bed Stratocaster case with a low neck rest, the tip of the angled headstock touches the bottom foam before the neck rests in the cradle—transferring drop shock straight into the truss-rod cavity at the nut. Always verify a clean finger or paper gap under the headstock tip.",
  },
];

export default function HomePage() {
  const allArticles = getAllArticleIndex();
  // STRICT RULE: ONLY transactional articles with verified local .webp < 100 KB images
  const photoComparisons = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfo = getFeaturedInformationalArticles(6);

  const clusterCounts = new Map<string, { trans: number; info: number }>();
  for (const a of allArticles) {
    const cur = clusterCounts.get(a.cluster) || { trans: 0, info: 0 };
    if (a.type === "transactional") cur.trans++;
    else cur.info++;
    clusterCounts.set(a.cluster, cur);
  }

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_DOMAIN,
    url: `${SITE_URL}/`,
    description:
      "Search guitar cases and gig bags by guitar model or exact instrument dimensions, distinguishing Manufacturer-Confirmed Fits from Dimensional Matches.",
  };

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    email: LEGAL_OWNER.email,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* 1. HERO AURORA + INTERACTIVE GUITAR CASE FIT FINDER (prunex1.com 60fps Engine) */}
      <section className="hero pb-16 pt-12 sm:pt-16">
        <div className="hero-aurora" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />

        <div className="wrap">
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold text-[#fde68a]">
              <span className="h-2 w-2 rounded-full bg-[#10b981]" />
              Manufacturer-Confirmed Fits vs Dimensional Matches · Inches &amp; Millimeters
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Does My Guitar Fit Here?{" "}
              <span className="text-gradient">Verify Case Fit Before You Buy.</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Search hardshell cases and padded gig bags by exact guitar model or by your
              instrument&apos;s length, bout width, and body depth—avoiding molded cavity traps,
              angled-headstock snap risks, and costly returns.
            </p>
          </div>

          <div className="mt-9">
            <GuitarCaseFitFinder />
          </div>

          {/* Precision Metrics Strip */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { stat: "1,000 Reviews", label: "Model-Specific Case Comparisons" },
              { stat: "1,500 Guides", label: "Measurements & Cavity Checks" },
              { stat: "2-Tier Fit", label: "Confirmed OEM vs Dimensional" },
              { stat: "10 Silos", label: "Electric, Acoustic, Classical & Bass" },
            ].map((m) => (
              <div
                key={m.label}
                data-reveal
                className="rounded-2xl border border-white/12 bg-white/8 p-4 text-center"
              >
                <div className="font-display text-2xl font-extrabold text-white">{m.stat}</div>
                <div className="mt-1 text-xs font-medium text-slate-300">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. DUAL MARQUEE TICKER (Adapted directly from prunex1.com) */}
      <div className="border-b border-[#dcd8cf] bg-white py-5">
        <div className="marquee">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-display text-base font-bold text-[#111c26]/85"
              aria-hidden={k === 1}
            >
              {TICKER_ROW_1.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-2.5 w-2.5 rotate-45 rounded-[2px] bg-gradient-to-br from-[#10b981] to-[#d97706]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="marquee reverse mt-3" aria-hidden="true">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track text-xs font-semibold uppercase tracking-[0.14em] text-[#b45309]"
            >
              {TICKER_ROW_2.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. MANDATORY HOME VISUAL SECTION: ONLY TRANSACTIONAL ARTICLES WITH VERIFIED <100 KB WEBP PHOTOS */}
      {photoComparisons.length > 0 && (
        <section id="featured-reviews" className="wrap py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow">Featured Fit-Verified Case Comparisons</span>
              <SplitHeading
                text="Top Guitar Case & Gig Bag Guides"
                accent={{ text: "with Real Cavity Breakdowns", className: "text-[#d97706]" }}
                className="mt-2 font-display text-3xl font-extrabold text-[#111c26] sm:text-4xl"
              />
              <p className="mt-2 max-w-2xl text-sm text-[#4b5c6b]">
                Our flagship buying guides across every guitar silhouette—each verified for exact
                interior clearance, headstock pitch support, and direct US/ES availability.
              </p>
            </div>
            <Link href="/guides/" data-magnetic className="btn btn-ghost text-xs">
              Browse All 1,000 Case Reviews →
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {photoComparisons.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                data-reveal
                className="card spot group flex flex-col overflow-hidden"
              >
                <div className="aspect-[3/2] w-full overflow-hidden bg-[#0b1118]">
                  <img
                    src={art.image!}
                    alt={art.imageAlt || art.title}
                    width={art.imageWidth || 840}
                    height={art.imageHeight || 560}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#059669]">
                    ✓ Verified Fit Comparison
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-bold leading-snug text-[#111c26] group-hover:text-[#d97706]">
                    {art.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#4b5c6b]">
                    {art.metaDescription}
                  </p>
                  <div className="mt-auto pt-3 text-xs font-bold text-[#111c26] group-hover:text-[#d97706]">
                    Check interior fit &amp; dimensions →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 4. INTERACTIVE 5-POINT GUITAR MEASUREMENT BLUEPRINT */}
      <section className="wrap py-10">
        <GuitarMeasureDiagram />
      </section>

      {/* 5. BENTO GRID OF ALL 10 SEO CLUSTERS / SILOS (<= 3 Clicks Crawl Architecture) */}
      <section className="wrap py-16">
        <div className="max-w-2xl">
          <span className="eyebrow">Explore by Guitar Body &amp; Case Architecture</span>
          <SplitHeading
            text="10 Dedicated Fit Silos"
            accent={{ text: "Across Every Guitar Shape", className: "text-[#059669]" }}
            className="mt-2 font-display text-3xl font-extrabold text-[#111c26] sm:text-4xl"
          />
          <p className="mt-2 text-sm text-[#4b5c6b]">
            From 17° angled-headstock Les Pauls and 16&quot; semi-hollows to 17&quot; Jumbos,
            52 mm classicals, Flying Vs, headless electrics, and 30&quot; short-scale basses.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CLUSTERS.map((c, idx) => {
            const counts = clusterCounts.get(c.id) || {
              trans: c.transactionalTarget,
              info: c.informationalTarget,
            };
            const isHeroTile = idx === 0;
            return (
              <Link
                key={c.id}
                href={`/category/${c.id}/`}
                data-reveal
                className={`card spot group flex flex-col p-6 ${
                  isHeroTile
                    ? "border-transparent bg-gradient-to-br from-[#0b1118] via-[#131e2b] to-[#26170f] text-white md:col-span-2 lg:col-span-1"
                    : "bg-white text-[#111c26]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[10px] font-extrabold uppercase tracking-wider ${
                      isHeroTile ? "text-[#fbbf24]" : "text-[#b45309]"
                    }`}
                  >
                    {c.eyebrow}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                      isHeroTile
                        ? "bg-white/15 text-[#6ee7b7]"
                        : "bg-[#f1efe9] text-[#111c26]"
                    }`}
                  >
                    {counts.trans + counts.info} guides
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-extrabold leading-snug">
                  {c.shortName}
                </h3>
                <p
                  className={`mt-2 text-xs leading-relaxed ${
                    isHeroTile ? "text-slate-300" : "text-[#4b5c6b]"
                  }`}
                >
                  {c.description}
                </p>
                <div
                  className={`mt-auto flex items-center justify-between pt-5 text-xs font-bold ${
                    isHeroTile ? "text-[#fbbf24]" : "text-[#111c26] group-hover:text-[#d97706]"
                  }`}
                >
                  <span>
                    {counts.trans} Reviews · {counts.info} Fit Guides
                  </span>
                  <span>Explore →</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 6. EDITOR'S TOP VERIFIED AMAZON PICKS + MEASUREMENT GUIDES */}
      <section className="wrap py-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <AmazonProductCard product={GUITAR_CASE_CATALOG.GATOR_GTSA_GTRELEC} compact />
          <AmazonProductCard product={GUITAR_CASE_CATALOG.MONO_M80_VERTIGO} compact />
        </div>

        {featuredInfo.length > 0 && (
          <div className="mt-12">
            <span className="eyebrow">Essential Sizing &amp; Cavity Guides</span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#111c26] sm:text-3xl">
              Measurement &amp; Compatibility Deep Dives
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {featuredInfo.map((art) => (
                <Link
                  key={art.slug}
                  href={`/${art.slug}/`}
                  data-reveal
                  className="card spot group flex flex-col p-5"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#0284c7]">
                    Measurement &amp; Fit Guide · {art.readTime}
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#111c26] group-hover:text-[#d97706]">
                    {art.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs text-[#4b5c6b]">{art.metaDescription}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 7. HOME FAQS */}
      <section className="wrap py-16">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.4fr]">
          <div>
            <span className="eyebrow">Quick Fit Answers</span>
            <SplitHeading
              text="Guitar Case Fit"
              accent={{ text: "Frequently Asked Questions", className: "text-[#d97706]" }}
              className="mt-2 font-display text-3xl font-extrabold text-[#111c26]"
            />
            <p className="mt-3 text-sm leading-relaxed text-[#4b5c6b]">
              Not sure whether a molded cavity will pinch your cutaway horn or leave your headstock
              unprotected? Read our verification methodology or message the Case Fit AI assistant.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/about/#methodology" className="btn btn-ghost text-xs">
                Our Verification Methodology
              </Link>
              <Link href="/guides/" className="btn btn-amber shine text-xs">
                Browse All Case Reviews
              </Link>
            </div>
          </div>

          <div className="space-y-3">
            {HOME_FAQS.map((f) => (
              <details
                key={f.q}
                data-reveal
                className="group rounded-2xl border border-[#dcd8cf] bg-white p-5 open:shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-[#111c26]">
                  <span>{f.q}</span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#f1efe9] text-[#111c26] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[#3a4b5c]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
