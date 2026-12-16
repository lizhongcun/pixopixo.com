import type { Metadata } from "next";
import { LegalPage } from "../legal-components";
import { isEnabled, publicDeveloperName, siteConfig } from "@/src/config/site";

export const metadata: Metadata = { title: "Delete Account", description: "Public instructions for deleting a Pixopixo account and associated data.", alternates: { canonical: "/delete-account" } };

const deletionMailto = `mailto:${siteConfig.privacyEmail}?subject=Pixopixo%20Account%20Deletion%20Request`;

export default function DeleteAccountPage() {
  return <LegalPage eyebrow="Account and data" title="Delete your Pixopixo account" intro={`You can ask ${publicDeveloperName} to delete your Pixopixo account and associated data by email. You do not need to reinstall the app or send a password.`}>
    <section className="action-panel"><h2>Submit a deletion request</h2><p>Email us from the address associated with your Pixopixo account, if possible. Use the subject “Pixopixo Account Deletion Request” and provide only your account email or username so we can locate the correct record.</p><a className="button button-primary" href={deletionMailto}>Email a deletion request <span aria-hidden="true">↗</span></a><p className="copy-address">Privacy email: <strong>{siteConfig.privacyEmail}</strong></p></section>
    <section><h2>What deletion covers</h2><ul><li>Your account profile, sign-in details and access to the account.</li>{isEnabled(siteConfig.features.uploads) && <li>Drafts, uploaded media, and generated content associated with the account, subject to the retention exceptions below.</li>}{isEnabled(siteConfig.features.publishing) && <li>Published works associated with the account. Removal from active service can take time to propagate through caches and backups.</li>}<li>Support messages we no longer need to process or document your request.</li></ul></section>
    <section><h2>Information we can retain temporarily</h2><p>Limited information can be retained when reasonably necessary for security, fraud and abuse prevention, financial records, disputes, enforcement, or legal obligations. If you have a question about a specific record, include it in your request.</p></section>
    <section><h2>Timing and confirmation</h2><p>We aim to acknowledge your message within {siteConfig.expectedSupportResponseTime}. The time needed to complete deletion can vary. We will email you if we need more information to verify your request and let you know when deletion is complete.</p></section>
    <section><h2>Important consequences</h2><p>Account deletion is irreversible. You can lose access to your profile and associated content. If you have a subscription, check its status with your billing provider and cancel it separately. For a refund, contact the billing provider directly.</p></section>
    <section><h2>Need help?</h2><p>If you cannot access the email associated with the account, contact <a href={`mailto:${siteConfig.privacyEmail}`}>{siteConfig.privacyEmail}</a> and explain the issue. Do not send a password, government ID, or unnecessary sensitive information.</p></section>
  </LegalPage>;
}
