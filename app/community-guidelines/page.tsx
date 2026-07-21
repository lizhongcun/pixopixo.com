import type { Metadata } from "next";
import { LegalPage } from "../legal-components";
import { isEnabled, publicAbuseEmail, siteConfig } from "@/src/config/site";

export const metadata: Metadata = { title: "Community Guidelines", description: "Pixopixo rules for safe and respectful content and behavior.", alternates: { canonical: "/community-guidelines" } };

const prohibited = [
  ["Sexual exploitation and child sexual abuse material", "Never create, upload, share, solicit, or promote child sexual abuse material or the sexual exploitation of any person."],
  ["Non-consensual sexual content", "Do not share intimate or sexual content without the informed consent of every person depicted."],
  ["Graphic violence", "Do not publish content that celebrates, encourages, or gratuitously depicts extreme violence or suffering."],
  ["Harassment and bullying", "Do not threaten, shame, stalk, intimidate, or coordinate abuse against another person."],
  ["Hate speech", "Do not attack, dehumanize, or promote exclusion or violence based on protected characteristics."],
  ["Dangerous or illegal activities", "Do not promote serious wrongdoing, self-harm, dangerous challenges, weapons misuse, or instructions intended to cause harm."],
  ["Fraud, spam, and impersonation", "Do not mislead people about identity, manipulate engagement, distribute scams, or repeatedly post unwanted content."],
  ["Privacy violations", "Do not expose private information, recordings, images, or identifying data without permission or legal authority."],
  ["Copyright infringement", "Upload only content you created or are authorized to use. Respect trademarks and other intellectual-property rights."],
  ["Malicious or deceptive AI-generated content", "Do not use synthetic content to defraud, impersonate, exploit, or materially mislead people about important events or decisions."],
];

export default function CommunityGuidelinesPage() {
  return <LegalPage title="Pixopixo Community Guidelines" intro="These rules apply wherever Pixopixo allows users to submit, share, or interact with content.">
    <section><h2>Our standard</h2><p>Pixopixo is designed for creative interactive video. Treat people with dignity, respect consent, and consider the real-world impact of what you create or share.</p></section>
    <section><h2>Content and behavior we prohibit</h2><div className="guideline-list">{prohibited.map(([title, text], index) => <article key={title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></section>
    <section><h2>Reporting concerns</h2>{isEnabled(siteConfig.features.inAppReporting) ? <p>Use the report control available on supported content or user profiles in the App. You can also email <a href={`mailto:${publicAbuseEmail}`}>{publicAbuseEmail}</a> with the content or account identifier and a concise description. Do not resend illegal material.</p> : <p>The App’s in-product reporting capability has not been verified in this repository. For website or content concerns, email <a href={`mailto:${publicAbuseEmail}`}>{publicAbuseEmail}</a> with the relevant identifier and a concise description. Do not resend illegal material.</p>}</section>
    <section><h2>Enforcement</h2><p>Depending on severity and context, action can include content removal, reduced visibility, feature restrictions, account suspension, termination, preservation of evidence, or referral to relevant authorities. We consider context, credible information, user safety, and applicable law.</p></section>
  </LegalPage>;
}
