import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "../legal-components";
import { isEnabled, publicAbuseEmail, siteConfig } from "@/src/config/site";

export const metadata: Metadata = { title: "Support", description: "Contact Pixopixo Support for product help, privacy requests, content reports, and account deletion.", alternates: { canonical: "/support" } };

export default function SupportPage() {
  return <LegalPage eyebrow="Help center" title="Pixopixo Support" intro="Use the appropriate email channel below. We do not operate an online chat or a public support form.">
    <section><h2>Contact channels</h2><div className="contact-grid">
      <article><h3>Product support</h3><a href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a><p>Include the App version, device model, Android version, and a concise description. Do not send passwords.</p></article>
      <article><h3>Privacy requests</h3><a href={`mailto:${siteConfig.privacyEmail}?subject=Pixopixo%20Privacy%20Request`}>{siteConfig.privacyEmail}</a><p>Use this address for access, correction, deletion, or other privacy rights.</p></article>
      <article><h3>Report content or abuse</h3><a href={`mailto:${publicAbuseEmail}?subject=Pixopixo%20Content%20Report`}>{publicAbuseEmail}</a><p>Provide the content or account identifier and the reason for the report. Do not resend illegal material.</p></article>
      <article><h3>Copyright or intellectual property</h3><a href={`mailto:${publicAbuseEmail}?subject=Pixopixo%20Intellectual%20Property%20Report`}>{publicAbuseEmail}</a><p>Identify the protected work, the material at issue, your contact details, and the basis of your request.</p></article>
    </div><p>We aim to acknowledge messages within {siteConfig.expectedSupportResponseTime}. Complex safety, privacy, or legal requests can take longer to investigate.</p></section>
    <section><h2>Account deletion</h2><p>You do not need to reinstall Pixopixo to request deletion. Follow the steps on our <Link href="/delete-account">Delete Account</Link> page.</p></section>
    <section><h2>Frequently asked questions</h2><div className="faq-list">
      <details><summary>How do interactive videos work?</summary><p>A Pixopixo story presents on-screen controls at supported moments. Use the action shown, and the video responds with the next reaction or story moment available in that experience.</p></details>
      {isEnabled(siteConfig.features.blow) && <details><summary>Why does Pixopixo request microphone access?</summary><p>Supported microphone interactions use audio input to recognize an action such as a blow. Pixopixo should request access only when you choose a feature that needs it. You can deny access and continue using features that do not require the microphone.</p></details>}
      {isEnabled(siteConfig.features.shake) && <details><summary>Why does Pixopixo use motion sensors?</summary><p>Supported movement interactions use device sensor readings to recognize an action such as a shake. Features that do not require motion input remain available.</p></details>}
      <details><summary>Can I use the App without optional permissions?</summary><p>You can deny an optional permission. The specific interaction that needs it will not work, while available features that do not depend on that permission can still be used.</p></details>
      <details><summary>How do I report a video or user?</summary><p>{isEnabled(siteConfig.features.inAppReporting) ? "Use the report control on supported content or profiles, or email the abuse address above." : `Email ${publicAbuseEmail} with the content or account identifier and a concise explanation. In-App reporting is a release requirement if public user content is enabled.`}</p></details>
      <details><summary>How do I delete my account?</summary><p>Use the public <Link href="/delete-account">account deletion page</Link>. It explains the verified channel and the minimum information needed.</p></details>
      <details><summary>How do I remove uploaded or published content?</summary><p>{isEnabled(siteConfig.features.publishing) ? "Use the removal or unpublish control provided with the content. If it is unavailable, contact support with the content identifier." : "No public upload or publishing claim is made until those features are verified. Contact support if you need help removing information associated with you."}</p></details>
    </div></section>
  </LegalPage>;
}
