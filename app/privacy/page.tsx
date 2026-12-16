import type { Metadata } from "next";
import Link from "next/link";
import { DataTable, LegalPage } from "../legal-components";
import { isEnabled, publicDeveloperName, siteConfig } from "@/src/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Pixopixo handles website visits, support messages and privacy requests.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  const microphone = isEnabled(siteConfig.features.blow);
  const motion = isEnabled(siteConfig.features.shake);
  const media = isEnabled(siteConfig.features.photoVideoPicker);

  return <LegalPage
    title="Pixopixo Privacy Policy"
    intro={`${publicDeveloperName} operates pixopixo.com. This policy explains how we handle information when you visit this website, email our team or ask us to help with your account.`}
  >
    <section>
      <h2>When you visit this website</h2>
      <p>You can browse without creating an account. Our hosting provider processes technical information such as your IP address, browser type, the page you requested and the time of the request. This helps deliver pages, troubleshoot problems and protect the site from abuse.</p>
      <p>The site does not use advertising pixels or behavioral tracking scripts. You do not need to grant camera, microphone or photo access to read these pages.</p>
    </section>
    <section>
      <h2>When you contact us</h2>
      <p>When you send an email, we receive your email address and the information you include, such as an account identifier, a description of a problem or a screenshot. We use it to reply, investigate reports and handle requests about your data.</p>
      <p>Include only what we need to understand the issue. Please remove personal details from screenshots and never send passwords, verification codes or payment card numbers.</p>
    </section>
    {(microphone || motion || media) && <section>
      <h2>Device permissions in Pixopixo</h2>
      <ul>
        {microphone && <li><strong>Microphone</strong> input allows a video to respond to an action such as blowing.{isEnabled(siteConfig.features.microphoneOnDeviceOnly) && " The signal stays on your device and is not stored or uploaded."}</li>}
        {motion && <li><strong>Motion sensors</strong> recognize actions such as shaking your device.{isEnabled(siteConfig.features.motionOnDeviceOnly) && " Sensor readings stay on your device and are not stored or uploaded."}</li>}
        {media && <li><strong>Photo and video access</strong> lets you choose media for an upload or creation tool.</li>}
      </ul>
    </section>}
    {isEnabled(siteConfig.publicUgcEnabled) && <section>
      <h2>Public content</h2>
      <p>People may see content and profile information you choose to publish. Review the visibility settings before sharing anything personal.</p>
    </section>}
    <section>
      <h2>Sharing and retention</h2>
      <p>Our hosting and email providers process information to deliver the website and messages. We may also need to disclose information to comply with a legal obligation or protect people from fraud or abuse. We do not sell personal information.</p>
      <p>Depending on where you live, our providers may process information outside your country. You can contact us to ask how a particular request is handled.</p>
      <p>We keep correspondence for as long as needed to resolve the request, address disputes and meet legal obligations. Hosting providers manage technical logs according to their operational and security schedules.</p>
    </section>
    <DataTable />
    <section>
      <h2>Your choices</h2>
      <p>To ask for a copy, correction or deletion of your information, email <a href={`mailto:${siteConfig.privacyEmail}?subject=Pixopixo%20Privacy%20Request`}>{siteConfig.privacyEmail}</a>. You can also ask us to restrict processing, object to a use of your information or withdraw consent where applicable. We may need to verify your identity before acting on a request.</p>
      <p>For account removal, follow our <Link href="/delete-account">account deletion instructions</Link>. If you are a parent or guardian concerned about information a child has shared with us, contact us at the same address.</p>
    </section>
    <section>
      <h2>Policy updates and contact</h2>
      <p>We update this page when our practices change. The date at the top shows the latest revision. For questions about this policy, <Link href="/contact">contact our team</Link> at {publicDeveloperName}.</p>
    </section>
  </LegalPage>;
}
