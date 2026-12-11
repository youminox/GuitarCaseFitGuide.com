import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Amazon Affiliate Disclosure",
  description: `Official Amazon Associates and affiliate disclosure for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure/` },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <span className="eyebrow">FTC &amp; Amazon Associates Compliance</span>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#111c26]">
        Amazon Affiliate Disclosure — {SITE_DOMAIN}
      </h1>

      <div className="prose-gcfg mt-6 rounded-3xl border border-[#dcd8cf] bg-white p-6 sm:p-9">
        <p>
          <strong>As an Amazon Associate I earn from qualifying purchases.</strong>
        </p>
        <p>
          <strong>{SITE_DOMAIN}</strong> (owned by <strong>{LEGAL_OWNER.name}</strong>, domiciled in{" "}
          <strong>{LEGAL_OWNER.location}</strong>, email{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="underline">
            {LEGAL_OWNER.email}
          </a>
          ) participates in the Amazon Services LLC Associates Program (United States,{" "}
          <code>amazon.com</code>, tracking ID <code>charlielingan-20</code>) and the Amazon EU
          Associates Programme (Spain, <code>amazon.es</code>, tracking ID{" "}
          <code>charlielingan-21</code>), affiliate advertising programs designed to provide a means
          for sites to earn advertising fees by advertising and linking to Amazon properties.
        </p>

        <h2>How Affiliate Links Work on {SITE_DOMAIN}</h2>
        <p>
          When you click a clearly marked Amazon product link on {SITE_DOMAIN} and complete a
          qualifying purchase, we may earn a small referral commission at{" "}
          <strong>zero extra cost to you</strong>. All commercial affiliate links carry{" "}
          <code>rel=&quot;nofollow sponsored&quot;</code> attributes in compliance with FTC and
          Google Search Essentials guidelines.
        </p>

        <h2>Editorial Integrity</h2>
        <p>
          Affiliate commissions never dictate whether a guitar case is marked as a{" "}
          <em>Manufacturer-Confirmed Fit</em>, <em>Dimensional Match</em>, or incompatible mismatch.
          Our primary goal is preventing cracked headstocks, pinched cutaways, and avoidable returns.
        </p>
      </div>
    </div>
  );
}
