import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

const PAGE_PATH = "/carlos-eden-lingan-borja/";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner & Publisher`,
  description:
    "Official ownership, editorial governance, business background, and direct contact information for CARLOS EDEN LINGAN BORJA (Charlie Lingan), founder and owner of GuitarCaseFitGuide.com.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: PAGE_URL,
    siteName: SITE_DOMAIN,
    title: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ${SITE_DOMAIN}`,
    description:
      "Meet CARLOS EDEN LINGAN BORJA (Charlie Lingan), owner and editorial director of GuitarCaseFitGuide.com, dedicated to verified guitar and bass case fit accuracy.",
  },
};

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${PAGE_URL}#profilepage`,
  url: PAGE_URL,
  name: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ${SITE_DOMAIN}`,
  inLanguage: "en",
  mainEntity: {
    "@type": "Person",
    "@id": `${SITE_URL}/#carlos-eden-lingan-borja`,
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    jobTitle: `Founder, Legal Owner & Editorial Director of ${SITE_DOMAIN}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lima",
      addressCountry: "PE",
    },
    worksFor: {
      "@type": "Organization",
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
    knowsAbout: [
      "Guitar hardshell case compatibility engineering",
      "Bass and acoustic gig bag dimensional verification",
      "Instrument protection and touring gear publishing",
      "Digital brand building and independent web publishing",
    ],
  },
};

const VENTURES = [
  {
    name: "You Minox",
    category: "Digital Publishing & Product Research",
    detail:
      "Independent digital venture focused on specialized buying-decision web properties, structured compatibility tools, and transparent reader-first editorial systems.",
  },
  {
    name: "Venzzio",
    category: "Brand Development & Commerce",
    detail:
      "Commercial brand initiative centered on clear market positioning, repeatable digital operations, and durable customer trust across competitive categories.",
  },
  {
    name: "Proflimsa",
    category: "Operational & Business Management",
    detail:
      "Established business track record emphasizing disciplined operations, reliable delivery standards, and accountable commercial relationships.",
  },
];

export default function CarlosEdenLinganBorjaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />

      {/* Variant 3: Technical Luthier Dossier Header */}
      <section className="hero pb-14 pt-12 sm:pb-16 sm:pt-16">
        <div className="hero-aurora" aria-hidden />
        <div className="hero-grid" aria-hidden />
        <div className="wrap relative">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-300"
          >
            <Link href="/" className="transition hover:text-[#fbbf24]">
              Home
            </Link>
            <span aria-hidden>/</span>
            <span className="text-white">Carlos Eden Lingan Borja</span>
          </nav>

          <div className="mt-6 max-w-4xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#f59e0b]/40 bg-[#f59e0b]/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#fbbf24]">
              Official Publisher Dossier · {SITE_DOMAIN}
            </span>
            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              CARLOS EDEN LINGAN BORJA{" "}
              <span className="text-gradient">(Charlie Lingan)</span>
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Transparent legal ownership, editorial governance, and direct
              communication details for <strong>{SITE_DOMAIN}</strong>—the
              dedicated reference helping guitarists and bassists verify whether
              a hardshell case or padded gig bag truly fits their instrument.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#34d399]">
                  Legal Owner
                </p>
                <p className="mt-1 font-display text-sm font-bold text-white">
                  CARLOS EDEN LINGAN BORJA
                </p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#38bdf8]">
                  Domicile
                </p>
                <p className="mt-1 font-display text-sm font-bold text-white">
                  {LEGAL_OWNER.location}
                </p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#fbbf24]">
                  Official Email
                </p>
                <a
                  href="mailto:info@charlielingan.com"
                  className="mt-1 block font-mono text-sm font-semibold text-[#fbbf24] underline decoration-[#fbbf24]/50 underline-offset-2 transition hover:text-white"
                >
                  info@charlielingan.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Modular Bento Layout (Variant 3) */}
      <div className="wrap space-y-10 py-14 sm:py-16">
        {/* Row 1: Identity & Official Founder Reference */}
        <div className="grid gap-6 lg:grid-cols-12">
          <section className="card p-7 sm:p-9 lg:col-span-7">
            <span className="eyebrow">E-E-A-T · Legal Accountability</span>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-[#111c26] sm:text-3xl">
              Ownership Accountability and Editorial Governance for
              GuitarCaseFitGuide.com
            </h2>
            <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-[#253645]">
              <p>
                <strong>guitarcasefitguide.com</strong> is wholly owned and
                published by{" "}
                <strong className="text-[#111c26]">
                  CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan
                </strong>
                , who serves as the project&apos;s founder, legal owner, and
                editorial director from {LEGAL_OWNER.location}. Every
                dimensional fit chart, headstock-suspension warning, and case
                comparison published across this platform operates under clear,
                verifiable human accountability.
              </p>
              <p>
                Maintaining an explicit ownership profile supports reader trust
                and aligns this publication with{" "}
                <strong className="text-[#111c26]">Google AdSense</strong>{" "}
                publisher policies, the{" "}
                <strong className="text-[#111c26]">
                  Amazon Associates Operating Agreement
                </strong>
                , and Google&apos;s Experience, Expertise, Authoritativeness,
                and Trustworthiness (
                <strong className="text-[#111c26]">E-E-A-T</strong>) quality
                framework.
              </p>
            </div>
          </section>

          <section className="flex flex-col justify-between rounded-3xl border border-[#d97706]/30 bg-gradient-to-br from-white via-[#fffbf2] to-[#fef3c7]/55 p-7 sm:p-9 lg:col-span-5">
            <div>
              <span className="eyebrow">Founder Profile</span>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-[#111c26]">
                Official Founder Hub Behind GuitarCaseFitGuide.com
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#253645]">
                Readers, gear partners, and publishers looking for broader
                background on the digital entrepreneur overseeing our guitar
                case compatibility library can visit the official personal site
                of{" "}
                <a
                  href="https://charlielingan.com"
                  className="font-bold text-[#b45309] underline decoration-[#d97706]/60 decoration-2 underline-offset-4 transition hover:text-[#111c26]"
                >
                  Charlie Lingan
                </a>{" "}
                for biographical details, active publishing initiatives, and
                broader portfolio insights.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5 border-t border-[#dcd8cf] pt-5">
              <Link href="/about/" className="btn btn-ghost text-xs">
                Fit Verification Methodology
              </Link>
              <Link
                href="/affiliate-disclosure/"
                className="btn btn-ghost text-xs"
              >
                Amazon Affiliate Disclosure
              </Link>
            </div>
          </section>
        </div>

        {/* Row 2: Authentic Niche Mission */}
        <section className="card p-7 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.35fr_0.95fr] lg:items-start">
            <div>
              <span className="eyebrow">Instrument Protection Purpose</span>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-[#111c26] sm:text-3xl">
                Why GuitarCaseFitGuide.com Exists for Hardshell Case and Gig Bag
                Fit Precision
              </h2>
              <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-[#253645]">
                <p>
                  Buying a guitar or bass case online often relies on vague
                  labels like &ldquo;fits most electrics&rdquo; or
                  &ldquo;standard dreadnought,&rdquo; which regularly leads to
                  pinched lower bouts, rattling small-body acoustics, or
                  dangerous lid pressure against 14°–17° angled headstocks.
                  <strong> GuitarCaseFitGuide.com</strong> was built specifically
                  to eliminate that guesswork before checkout.
                </p>
                <p>
                  By organizing compatibility lookups around both exact model
                  names and five-point instrument measurements—overall length,
                  body length, upper bout, lower bout, and bridge-inclusive
                  depth—the site clearly separates{" "}
                  <strong className="text-[#059669]">
                    Manufacturer-Confirmed Fits
                  </strong>{" "}
                  from calculated{" "}
                  <strong className="text-[#0284c7]">
                    Dimensional Matches
                  </strong>
                  . That structured comparison helps touring musicians, home
                  players, and collectors choose the right molded ABS hardshell,
                  ATA flight case, or padded hybrid gig bag on the first try,
                  saving money, preventing avoidable return shipping, and
                  safeguarding valuable instruments.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#dcd8cf] bg-[#f8f7f4] p-6">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#111c26]">
                5-Point Fit Standards Audited Here
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#253645]">
                <li className="flex items-start gap-2.5">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#10b981]" />
                  <span>
                    <strong>Manufacturer-Confirmed Fits:</strong> Direct OEM and
                    third-party published model approvals.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#0284c7]" />
                  <span>
                    <strong>Dimensional Matches:</strong> Interior cavity
                    tolerances checked across length, bouts, and depth.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#d97706]" />
                  <span>
                    <strong>Headstock &amp; Bridge Clearance:</strong> Neck
                    cradle support for angled headstocks, Bigsby arms, and tall
                    acoustic bridges.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#991b1b]" />
                  <span>
                    <strong>Transport Trade-Offs:</strong> Honest guidance on
                    hardshell protection vs. padded gig bag portability and
                    humidity stability.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Row 3: Business Trajectory Band (STRICTLY ZERO external links) */}
        <section className="overflow-hidden rounded-3xl bg-[#0b1118] p-7 text-white shadow-xl sm:p-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#34d399]/35 bg-[#34d399]/10 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#34d399]">
              Entrepreneurial Background
            </span>
            <h2 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">
              Commercial Venture Track Record of the GuitarCaseFitGuide.com
              Founder
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              The engineering discipline behind GuitarCaseFitGuide.com reflects
              Charlie Lingan&apos;s ongoing work as a digital entrepreneur and
              builder of established brands. His commercial trajectory spans
              independent web publishing, brand operations, and structured
              business management across initiatives including{" "}
              <strong className="text-white">You Minox</strong>,{" "}
              <strong className="text-white">Venzzio</strong>, and{" "}
              <strong className="text-white">Proflimsa</strong>.
            </p>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {VENTURES.map((venture) => (
              <div
                key={venture.name}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#fbbf24]">
                  {venture.category}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-white">
                  {venture.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {venture.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Row 4: Direct Official Contact Band */}
        <section className="rounded-3xl border border-[#dcd8cf] bg-white p-7 sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow">Reader &amp; Partner Desk</span>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-[#111c26] sm:text-3xl">
                Direct Editorial and Fit-Verification Inbox for
                GuitarCaseFitGuide.com
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#253645]">
                Have a question about an unusual guitar silhouette, a
                five-point measurement submission, a catalog SKU correction, or
                a commercial inquiry? Write directly to our official contact
                address at{" "}
                <a
                  href="mailto:info@charlielingan.com"
                  className="font-bold text-[#b45309] underline decoration-[#d97706]/50 underline-offset-4 transition hover:text-[#111c26]"
                >
                  info@charlielingan.com
                </a>
                .
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 sm:items-end">
              <a
                href="mailto:info@charlielingan.com?subject=GuitarCaseFitGuide.com%20Inquiry"
                className="btn btn-amber shine text-sm"
              >
                Email info@charlielingan.com
              </a>
              <span className="font-mono text-xs text-[#4b5c6b]">
                Direct line · CARLOS EDEN LINGAN BORJA
              </span>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
