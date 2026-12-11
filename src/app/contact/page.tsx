import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Legal Notice & Contact",
  description: `Legal ownership details and editorial contact information for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/contact/` },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <span className="eyebrow">Legal Notice &amp; Editorial Desk</span>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#111c26]">
        Legal Notice &amp; Contact — {SITE_DOMAIN}
      </h1>

      <div className="prose-gcfg mt-6 rounded-3xl border border-[#dcd8cf] bg-white p-6 sm:p-9">
        <h2>Website Owner &amp; Publisher Details</h2>
        <ul className="my-4 space-y-2">
          <li>
            <strong>Website:</strong> {SITE_DOMAIN} ({SITE_URL})
          </li>
          <li>
            <strong>Owner / Publisher:</strong> {LEGAL_OWNER.name}
          </li>
          <li>
            <strong>Domicile:</strong> {LEGAL_OWNER.location}
          </li>
          <li>
            <strong>Contact Email:</strong>{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#b45309] underline">
              {LEGAL_OWNER.email}
            </a>
          </li>
        </ul>

        <h2>Submit a Guitar Measurement or Fit Correction</h2>
        <p>
          Have an unusual vintage guitar, baritone, custom-shop cutaway, or case cavity dimension
          you would like our team to verify and add to our compatibility database? Send your guitar
          model and five-point measurements (overall length, body length, upper bout, lower bout,
          and max body depth including bridge/vibrato) to{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#b45309] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
