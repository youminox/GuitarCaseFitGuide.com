import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_DOMAIN}, detailing data collection, cookies, Google AdSense, Amazon Associates, and AI chat logging.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <span className="eyebrow">Legal Documentation</span>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#111c26]">
        Privacy Policy — {SITE_DOMAIN}
      </h1>
      <p className="mt-2 text-xs text-[#4b5c6b]">Last updated: December 10, 2026</p>

      <div className="prose-gcfg mt-6 rounded-3xl border border-[#dcd8cf] bg-white p-6 sm:p-9">
        <p>
          This Privacy Policy explains how <strong>{SITE_DOMAIN}</strong> (owned and operated by{" "}
          <strong>{LEGAL_OWNER.name}</strong>, domiciled in <strong>{LEGAL_OWNER.location}</strong>,
          contact email{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="underline">
            {LEGAL_OWNER.email}
          </a>
          ) collects, uses, and protects information when you visit our website.
        </p>

        <h2>1. Information We Collect</h2>
        <p>
          You can browse all guitar case fit charts, dimension tables, and guides on {SITE_DOMAIN}{" "}
          without creating an account. We process limited technical information automatically:
        </p>
        <ul className="my-3 space-y-1.5">
          <li>
            <strong>Region Detection (Client-Side):</strong> Your browser timezone and locale are
            read locally on your device strictly to route Amazon links to the most relevant store
            (Amazon.com for US/Global visitors or Amazon.es for Spain/Europe).
          </li>
          <li>
            <strong>Online Case Fit AI Chat:</strong> If you voluntarily use our floating AI chat
            widget, your chat prompts, page URL, and an anonymous browser-generated visitor ID are
            stored in our Supabase database solely to answer your compatibility question and improve
            fit accuracy. Please do not submit sensitive personal data in the chat box.
          </li>
          <li>
            <strong>Server &amp; Security Logs:</strong> Standard HTTP request metadata (IP address,
            user agent, referring URL) processed by our hosting infrastructure for security and
            uptime.
          </li>
        </ul>

        <h2>2. Cookies, Google AdSense &amp; Third-Party Advertising</h2>
        <p>
          {SITE_DOMAIN} uses Google AdSense Auto Ads to display advertisements. Google and its
          partners may use cookies to serve ads based on your prior visits to this site or other
          websites. You may opt out of personalized advertising by visiting Google Ads Settings or
          aboutads.info.
        </p>

        <h2>3. Amazon Associates Links</h2>
        <p>
          When you click an outbound link to Amazon.com (<code>charlielingan-20</code>) or Amazon.es
          (<code>charlielingan-21</code>), Amazon may place cookies to attribute qualifying
          purchases under Amazon&apos;s own Privacy Notice.
        </p>

        <h2>4. Your Rights &amp; Contact</h2>
        <p>
          To request access to or deletion of any chat log associated with your anonymous visitor
          session, or for any privacy inquiry regarding {SITE_DOMAIN}, please email{" "}
          <strong>{LEGAL_OWNER.name}</strong> at{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#b45309] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
