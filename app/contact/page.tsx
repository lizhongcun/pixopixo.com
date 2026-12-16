import type { Metadata } from "next";
import Link from "next/link";
import { publicDeveloperName, siteConfig } from "@/src/config/site";
import { LegalPage } from "../legal-components";

export const metadata: Metadata = {
  title: "Contact us",
  description: `Contact ${publicDeveloperName} about Pixopixo, partnerships, press, support and privacy.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <LegalPage
    eyebrow="Company"
    title="Contact us"
    intro={`Get in touch with ${publicDeveloperName}, the developer and operator of Pixopixo.`}
    showDates={false}
  >
    <section className="action-panel">
      <h2>Company inquiries</h2>
      <a href={`mailto:${siteConfig.supportEmail}?subject=Pixopixo%20Company%20Inquiry`}>{siteConfig.supportEmail}</a>
      <p>For business, press or partnership inquiries, include your name, your organization and a short description of what you have in mind.</p>
    </section>
    <section>
      <h2>Product help and feedback</h2>
      <p>Visit <Link href="/support">Pixopixo Support</Link> for troubleshooting, content reports and copyright questions. We aim to acknowledge messages within {siteConfig.expectedSupportResponseTime}.</p>
    </section>
    <section>
      <h2>Privacy and account requests</h2>
      <p>Read our <Link href="/privacy">Privacy Policy</Link> or follow the steps to <Link href="/delete-account">request account deletion</Link>. Please keep passwords, verification codes and payment details out of your message.</p>
    </section>
  </LegalPage>;
}
