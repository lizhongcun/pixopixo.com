import type { Metadata } from "next";
import { LegalPage } from "../legal-components";
import { isConfigured, isEnabled, publicDeveloperName, siteConfig } from "@/src/config/site";

export const metadata: Metadata = { title: "Delete Account", description: "Public instructions for deleting a Pixopixo account and associated data.", alternates: { canonical: "/delete-account" } };

const deletionMailto = `mailto:${siteConfig.privacyEmail}?subject=Pixopixo%20Account%20Deletion%20Request`;

export default function DeleteAccountPage() {
  const hasApi = isConfigured(siteConfig.accountDeletionApi) && String(siteConfig.accountDeletionApi).startsWith("https://");
  return <LegalPage eyebrow="Account and data" title="Delete your Pixopixo account" intro={`This public process is provided by ${publicDeveloperName} for Pixopixo users. You do not need to reinstall the App or provide a password to submit a request.`}>
    <section className="action-panel"><h2>Submit a deletion request</h2>{hasApi ? <p>The configured deletion service is available from the released App and its verified account controls.</p> : <><p>Email us from the address associated with your Pixopixo account, if possible. Use the subject “Pixopixo Account Deletion Request” and provide only your account email or username so we can locate the correct record.</p><a className="button button-primary" href={deletionMailto}>Email a deletion request <span aria-hidden="true">↗</span></a><p className="copy-address">Privacy email: <strong>{siteConfig.privacyEmail}</strong></p></>}</section>
    <section><h2>What deletion covers</h2><ul><li>Your account profile, authentication relationship, and account access, if accounts are enabled.</li>{isEnabled(siteConfig.features.uploads) && <li>Drafts, uploaded media, and generated content associated with the account, subject to the retention exceptions below.</li>}{isEnabled(siteConfig.features.publishing) && <li>Published works associated with the account. Removal from active service can take time to propagate through caches and backups.</li>}<li>Support data that is not required to document or complete the deletion request.</li></ul></section>
    <section><h2>Information we can retain temporarily</h2><p>Limited information can be retained when reasonably necessary for security, fraud and abuse prevention, financial records, disputes, enforcement, or legal obligations. Release-specific retention periods are maintained in the central compliance configuration and must be confirmed before this page is published. Backup copies are removed or overwritten on the applicable backup schedule and are not used for normal service operations.</p></section>
    <section><h2>Timing and confirmation</h2><p>We aim to acknowledge your message within {siteConfig.expectedSupportResponseTime}. The confirmed completion period must be configured from the actual account and storage systems. We will email you when the request is completed or if we need the minimum additional information required to verify the account.</p></section>
    <section><h2>Important consequences</h2><p>Account deletion is irreversible. You can lose access to your profile and associated content. Deleting an account does not automatically cancel a Google Play subscription or reverse a purchase; manage active billing separately through Google Play.</p></section>
    <section><h2>Need help?</h2><p>If you cannot access the email associated with the account, contact <a href={`mailto:${siteConfig.privacyEmail}`}>{siteConfig.privacyEmail}</a> and explain the issue. Do not send a password, government ID, or unnecessary sensitive information.</p></section>
  </LegalPage>;
}
