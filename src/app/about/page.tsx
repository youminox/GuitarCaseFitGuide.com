import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `About Us & Case Fit Verification Methodology`,
  description: `Learn how ${SITE_DOMAIN} verifies guitar case and gig bag dimensions, separates Manufacturer-Confirmed Fits from Dimensional Matches, and protects angled headstocks.`,
  alternates: { canonical: `${SITE_URL}/about/` },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <span className="eyebrow">E-E-A-T · Editorial Standards</span>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#111c26] sm:text-4xl">
        About {SITE_DOMAIN} &amp; How We Verify Guitar Case Fit
      </h1>

      <div className="prose-gcfg mt-6 rounded-3xl border border-[#dcd8cf] bg-white p-6 sm:p-9">
        <p>
          <strong>{SITE_DOMAIN}</strong> is an independent guitar hardware and instrument-protection
          reference built to answer one specific buying question with engineering precision:{" "}
          <strong>&ldquo;Does my guitar fit here?&rdquo;</strong>
        </p>
        <p>
          Standard retail product listings routinely label cases as &ldquo;universal electric&rdquo;
          or &ldquo;standard acoustic&rdquo;—yet a 41.25&quot; Fender Jazzmaster fails standard
          39.5&quot; Stratocaster cavities, a 17° back-angled Gibson Les Paul headstock snaps inside
          shallow flat-bed cases, and a 15&quot; OM/000 acoustic rattles destructively inside a
          16&quot; Dreadnought shell.
        </p>

        <h2 id="methodology">How We Research &amp; Evaluate Guitar Case Fit</h2>
        <p>
          Every guide and fit table on {SITE_NAME} follows a strict two-tier verification protocol:
        </p>
        <ul className="my-4 space-y-2">
          <li>
            <strong>1. Manufacturer-Confirmed Fit (✓):</strong> Reserved exclusively for OEM cases
            or third-party molded ABS/wood/ATA shells where the case manufacturer (Gator, SKB,
            Fender, Gibson, Taylor, Martin, Crossrock, Hiscox, Cordoba, TKL, Road Runner) explicitly
            publishes confirmed fit for that guitar body silhouette and neck-angle geometry.
          </li>
          <li>
            <strong>2. Dimensional Match (≈):</strong> Calculated by comparing five measured guitar
            dimensions—overall length, body length, upper bout, lower bout, and maximum depth across
            the bridge saddle, archtop crown, or folded Bigsby vibrato—against published interior
            cavity lengths and widths. We flag required tolerances (+0.25&quot; to +0.60&quot; for
            molded interiors) and always warn when horn contour or neck-cradle elevation must be
            double-checked.
          </li>
          <li>
            <strong>3. Headstock Pitch &amp; Suspension Audit:</strong> We separate flat 0°
            Fender-style headstocks from 14°–17° pitched Gibson/Epiphone/acoustic headstocks and
            wide 52 mm slotted classical headstocks, specifying the &ldquo;paper slide test&rdquo;
            so no headstock tip ever bottoms out against the case floor.
          </li>
          <li>
            <strong>4. Hardshell vs. Padded Hybrid Gig Bag Trade-Offs:</strong> We evaluate real
            transport scenarios—airline FAA carry-on vs. ATA 300 checked baggage, subway commuting,
            van stacking, and 45%–55% relative humidity retention for solid-top acoustics.
          </li>
        </ul>

        <h2>Ownership &amp; Editorial Independence</h2>
        <p>
          {SITE_DOMAIN} is owned and operated by <strong>{LEGAL_OWNER.name}</strong>, domiciled in{" "}
          <strong>{LEGAL_OWNER.location}</strong>. We do not accept paid placements to label an
          incompatible case as a confirmed fit. Our work is reader-supported through clearly labeled
          Amazon affiliate links (<Link href="/affiliate-disclosure/">read our full disclosure</Link>
          ).
        </p>
        <p>
          Spotted a dimension update or discontinued case SKU? Reach our editorial desk directly at{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#b45309] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
