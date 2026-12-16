import Link from "next/link";
import Image from "next/image";
import {
  publicDeveloperName,
  publicGooglePlayUrl,
  siteConfig,
} from "@/src/config/site";

export function Brand({ inverse = false }: { inverse?: boolean }) {
  return <Link className={`brand${inverse ? " brand-inverse" : ""}`} href="/" aria-label="Pixopixo home">
    {inverse ? <><Image src="/brand/pixopixo-app-icon.svg" alt="" width="40" height="40" /><span>{siteConfig.wordmark}</span></> : <Image src="/brand/pixopixo-wordmark.svg" alt="Pixopixo" width="1600" height="420" priority />}
  </Link>;
}

export function PlayLink({ className = "button button-primary", children = "Get the app" }: { className?: string; children?: React.ReactNode }) {
  if (!publicGooglePlayUrl) return null;
  return <a className={className} href={publicGooglePlayUrl} target="_blank" rel="noopener noreferrer">{children}<span aria-hidden="true">↗</span></a>;
}

function NavigationLinks() {
  return <>
    <Link href="/#how-it-works">How it works</Link>
    <Link href="/about">About</Link>
    <Link href="/privacy">Privacy</Link>
    <Link href="/support">Support</Link>
    <Link href="/contact">Contact</Link>
    <PlayLink />
  </>;
}

export function SiteHeader() {
  return <header className="site-header"><div className="shell header-inner">
    <Brand />
    <nav className="desktop-nav" aria-label="Main navigation">
      <NavigationLinks />
    </nav>
    <details className="mobile-menu"><summary>Menu</summary><nav aria-label="Mobile navigation">
      <NavigationLinks />
    </nav></details>
  </div></header>;
}

export function SiteFooter() {
  return <footer className="site-footer"><div className="shell footer-grid">
    <div className="footer-brand"><Brand inverse /><p>Developed and operated by<br />{publicDeveloperName}</p></div>
    <nav aria-label="Company, legal and support navigation">
      <Link href="/about">About us</Link><Link href="/contact">Contact us</Link>
      <Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms of Service</Link><Link href="/community-guidelines">Community Guidelines</Link><Link href="/support">Support</Link><Link href="/delete-account">Delete Account</Link>
    </nav>
    <div className="footer-contact"><span>Contact</span><a href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a></div>
    <p className="copyright">© {new Date().getFullYear()} {publicDeveloperName}. All rights reserved.</p>
  </div></footer>;
}

export function PageShell({ children }: { children: React.ReactNode }) {
  return <><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader /><main id="main-content">{children}</main><SiteFooter /></>;
}

export function LegalHeader({ eyebrow = "Legal", title, intro, showDates }: { eyebrow?: string; title: string; intro?: string; showDates: boolean }) {
  return <header className="legal-header"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{intro && <p className="legal-intro">{intro}</p>}{showDates && <p className="updated">Effective {siteConfig.effectiveDate} · Last updated {siteConfig.lastUpdated}</p>}</header>;
}
