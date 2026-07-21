import Link from "next/link";
import { PageShell } from "./site-shell";

export default function NotFound() {
  return <PageShell><section className="not-found shell"><p className="eyebrow">404 · Page not found</p><h1>This story<br />ends here.</h1><p>The page you requested does not exist or has moved.</p><div><Link className="button button-primary" href="/">Return home</Link><Link className="text-link" href="/support">Get support</Link></div></section></PageShell>;
}
