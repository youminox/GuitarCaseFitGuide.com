import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-[#dcd8cf] bg-[#0b1118] text-slate-300">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <p className="font-display text-xl font-extrabold text-white">
              {SITE_NAME}
              <span className="text-[#f59e0b]">.com</span>
            </p>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Independent guitar case and gig bag compatibility engineering. Every guide answers one
              exact buying question: &ldquo;Does my guitar fit here?&rdquo;—distinguishing
              Manufacturer-Confirmed Fits from Dimensional Matches.
            </p>
            <p className="mt-4 text-[11px] text-slate-400">
              {LEGAL_OWNER.location} ·{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="underline hover:text-white">
                {LEGAL_OWNER.email}
              </a>
            </p>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#fbbf24]">
              Electric &amp; Special Shapes
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              {CLUSTERS.slice(0, 4).map((c) => (
                <li key={c.id}>
                  <Link href={`/category/${c.id}/`} className="hover:text-white transition-colors">
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#34d399]">
              Acoustic, Classical, Bass &amp; Travel
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              {CLUSTERS.slice(4).map((c) => (
                <li key={c.id}>
                  <Link href={`/category/${c.id}/`} className="hover:text-white transition-colors">
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#38bdf8]">
              Trust, Methodology &amp; Legal
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/guides/" className="hover:text-white transition-colors">
                  All Case Comparisons Directory
                </Link>
              </li>
              <li>
                <Link href="/carlos-eden-lingan-borja/" className="hover:text-white transition-colors">
                  Owner &amp; Publisher
                </Link>
              </li>
              <li>
                <Link href="/about/" className="hover:text-white transition-colors">
                  About Us &amp; Fit Methodology
                </Link>
              </li>
              <li>
                <Link href="/affiliate-disclosure/" className="hover:text-white transition-colors">
                  Amazon Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy/" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service/" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-white transition-colors">
                  Legal Notice &amp; Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-[11px] leading-relaxed text-slate-400">
          <p>
            <strong className="text-slate-200">Amazon Associates Disclosure:</strong> {SITE_DOMAIN} is
            a participant in the Amazon Services LLC Associates Program and Amazon EU Associates
            Programme (tracking IDs: <code className="text-slate-300">charlielingan-20</code> for
            Amazon.com and <code className="text-slate-300">charlielingan-21</code> for Amazon.es).
            As an Amazon Associate we earn from qualifying purchases at no additional cost to you.
          </p>
          <p className="mt-2">
            © {new Date().getFullYear()} {SITE_DOMAIN} · This website is owned by{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-semibold text-[#fbbf24] underline decoration-[#fbbf24]/60 underline-offset-2 transition-colors hover:text-white"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            . All brand names and instrument models belong to their respective owners and are used
            strictly for dimensional compatibility reference.
          </p>
        </div>
      </div>
    </footer>
  );
}
