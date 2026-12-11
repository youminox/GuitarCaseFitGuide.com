import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service and dimensional accuracy disclaimer for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
};

export default function TermsOfServicePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <span className="eyebrow">Legal Documentation</span>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#111c26]">
        Terms of Service — {SITE_DOMAIN}
      </h1>
      <p className="mt-2 text-xs text-[#4b5c6b]">Last updated: December 10, 2026</p>

      <div className="prose-gcfg mt-6 rounded-3xl border border-[#dcd8cf] bg-white p-6 sm:p-9">
        <p>
          By accessing or using <strong>{SITE_DOMAIN}</strong>, operated by{" "}
          <strong>{LEGAL_OWNER.name}</strong> (domiciled in <strong>{LEGAL_OWNER.location}</strong>,
          email{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="underline">
            {LEGAL_OWNER.email}
          </a>
          ), you agree to these Terms of Service.
        </p>

        <h2>1. Informational Purpose &amp; Dimensional Verification</h2>
        <p>
          All guitar dimensions, interior case cavity measurements, Manufacturer-Confirmed Fit
          references, and Dimensional Match calculations on {SITE_DOMAIN} are provided for
          informational and purchasing research purposes. Instrument makers and case manufacturers
          occasionally revise body contours, hardware heights (such as vibratos or locking tuners),
          or foam molding tolerances without changing SKU numbers. Always verify your own guitar
          measurements and confirm retailer return policies prior to purchase.
        </p>

        <h2>2. Trademarks &amp; Brand Independence</h2>
        <p>
          All guitar, bass, and case brand names (including Fender, Gibson, Epiphone, PRS, Ibanez,
          Martin, Taylor, Yamaha, Cordoba, Gator, SKB, MONO, Crossrock, and Hiscox) are trademarks
          of their respective owners. {SITE_DOMAIN} is an independent publication and is not
          sponsored by or affiliated with those manufacturers.
        </p>

        <h2>3. External Retailer Links &amp; Pricing</h2>
        <p>
          Product availability, specifications, and prices on Amazon.com and Amazon.es change
          frequently. {SITE_DOMAIN} makes no warranty regarding third-party retailer inventory,
          pricing, shipping, or fulfillment.
        </p>

        <h2>4. Intellectual Property &amp; Contact</h2>
        <p>
          All original text, fit guides, interactive calculators, and custom editorial graphics on{" "}
          {SITE_DOMAIN} are the property of <strong>{LEGAL_OWNER.name}</strong>. For permissions or
          legal notices, contact{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#b45309] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
