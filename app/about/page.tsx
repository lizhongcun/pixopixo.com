import type { Metadata } from "next";
import Link from "next/link";
import { publicDeveloperName } from "@/src/config/site";
import { LegalPage } from "../legal-components";

export const metadata: Metadata = {
  title: "About us",
  description: `Learn how ${publicDeveloperName} builds Pixopixo, an interactive video platform for mobile storytelling.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <LegalPage
    eyebrow="About us"
    title="About Pixopixo"
    intro={`${publicDeveloperName} develops and operates Pixopixo. We build interactive video experiences that let viewers take part in a story as it unfolds.`}
    showDates={false}
  >
    <section>
      <h2>How a story becomes playable</h2>
      <p>A scene plays until it reaches a moment where you can act. An on-screen prompt shows you what to do. Your action can reveal a reaction, change the pace of a scene or move the story forward.</p>
      <p>We design these moments for short videos on mobile devices. Our goal is to make each prompt feel like part of the scene, so you can follow the story without learning a new set of controls.</p>
      <Link href="/#how-it-works">See how Pixopixo works</Link>
    </section>
    <section>
      <h2>Our approach to privacy and safety</h2>
      <p>Our <Link href="/privacy">Privacy Policy</Link> explains how we handle website visits and messages. Our <Link href="/community-guidelines">Community Guidelines</Link> explain what we expect from people who share content and how to report a concern.</p>
    </section>
    <section>
      <h2>Company and contact</h2>
      <p>{publicDeveloperName} operates this official website, pixopixo.com. You can contact our team about the company, the product or a potential collaboration.</p>
      <Link className="button button-primary" href="/contact">Contact us <span aria-hidden="true">→</span></Link>
    </section>
  </LegalPage>;
}
