import Link from "next/link";
import Image from "next/image";
import { isEnabled, publicGooglePlayUrl, siteConfig } from "@/src/config/site";
import { PageShell, PlayLink } from "./site-shell";

const verifiedActions = [
  isEnabled(siteConfig.features.tap) && "tap",
  isEnabled(siteConfig.features.shake) && "shake",
  isEnabled(siteConfig.features.blow) && "blow",
  isEnabled(siteConfig.features.choices) && "make a choice",
].filter(Boolean) as string[];

function interactionSentence() {
  if (!verifiedActions.length) return "Follow the controls presented by each story — and see the video respond.";
  const actions = verifiedActions.length === 1 ? verifiedActions[0] : `${verifiedActions.slice(0, -1).join(", ")}, or ${verifiedActions.at(-1)}`;
  return `${actions.charAt(0).toUpperCase()}${actions.slice(1)} — and see the story respond.`;
}

const verifiedPermissions = [
  isEnabled(siteConfig.features.blow) && {
    title: "Microphone",
    text: "Used only for microphone-based interactions such as detecting a blow.",
    local: isEnabled(siteConfig.features.microphoneOnDeviceOnly),
  },
  isEnabled(siteConfig.features.shake) && {
    title: "Motion sensors",
    text: "Used to recognize supported movement interactions.",
    local: isEnabled(siteConfig.features.motionOnDeviceOnly),
  },
  isEnabled(siteConfig.features.photoVideoPicker) && {
    title: "Photos and videos",
    text: "Used only when you choose media through an available upload or creation feature.",
    local: false,
  },
].filter(Boolean) as { title: string; text: string; local: boolean }[];

export default function Home() {
  return <PageShell>
    <section className="hero section" aria-labelledby="hero-title"><div className="shell hero-grid">
      <div className="hero-copy"><p className="eyebrow">Interactive video · Android</p><h1 id="hero-title">THE FUTURE<br />IS <span>PLAYABLE.</span></h1><p className="hero-subtitle">Video you can play.</p><p className="hero-description">{interactionSentence()}</p>
        <div className="hero-actions"><PlayLink className="button button-primary">Get it on Google Play</PlayLink><Link className="text-link" href="#how-it-works">See how it works <span aria-hidden="true">↓</span></Link></div>
        {!publicGooglePlayUrl && <p className="release-note">The official Google Play link will appear here once the listing is live.</p>}
      </div>
      <figure className="brand-hero-visual"><div className="visual-label"><span>JOYSTICK P</span><span>ROUND 04</span></div><div className="icon-stage"><Image src="/brand/pixopixo-app-icon.svg" alt="Pixopixo app icon: a joystick-shaped P with a video play button" width="1024" height="1024" priority /><div className="motion-line motion-line-one" /><div className="motion-line motion-line-two" /><span className="visual-action">PLAY</span></div><figcaption>The Pixopixo Joystick P combines video and interaction in one mark.</figcaption></figure>
    </div></section>

    <section className="section section-muted" id="how-it-works" aria-labelledby="how-title"><div className="shell">
      <p className="eyebrow">How it works</p><h2 id="how-title">Watch it. Play it.<br />See it respond.</h2>
      <div className="step-grid"><article><span>01</span><h3>Watch</h3><p>Discover short interactive stories designed for mobile.</p></article><article><span>02</span><h3>Interact</h3><p>{verifiedActions.length ? `Use supported actions such as ${verifiedActions.join(", ")}.` : "Follow the on-screen prompt and use the actions available in that story."}</p></article><article><span>03</span><h3>See the result</h3><p>Your interaction can trigger a response or reveal the next moment in the story.</p></article></div>
    </div></section>

    <section className="section privacy-section" aria-labelledby="control-title"><div className="shell privacy-grid">
      <div><p className="eyebrow">Privacy and control</p><h2 id="control-title">You stay<br />in control.</h2><p className="section-lead">Pixopixo describes a permission before a feature requests it. Optional permissions can be denied; features that do not require that permission remain available.</p><div className="policy-links"><Link href="/privacy">Read our Privacy Policy <span>→</span></Link><Link href="/delete-account">Manage or delete your account <span>→</span></Link><Link href="/support">Get support <span>→</span></Link></div></div>
      {verifiedPermissions.length > 0 && <div className="permission-list">{verifiedPermissions.slice(0, 3).map((permission) => <article key={permission.title}><span aria-hidden="true">●</span><div><h3>{permission.title}</h3><p>{permission.text}</p>{permission.local && <strong>Processed on your device and not stored or uploaded.</strong>}</div></article>)}</div>}
    </div></section>

    <section className="download-section" aria-labelledby="download-title"><div className="shell download-inner"><div><p className="eyebrow">Pixopixo for Android</p><h2 id="download-title">Ready to make<br />video playable?</h2></div><div><PlayLink className="button button-dark">Get it on Google Play</PlayLink>{!publicGooglePlayUrl && <p>Google Play availability will be linked after the public listing is confirmed.</p>}</div></div></section>
  </PageShell>;
}
