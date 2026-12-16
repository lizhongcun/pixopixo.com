import type { Metadata } from "next";
import { siteConfig } from "@/src/config/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || siteConfig.domain),
  title: { default: "Pixopixo — The future is playable.", template: "%s | Pixopixo" },
  description: `Pixopixo is an interactive video platform by ${siteConfig.legalDeveloperName}. Follow the prompts in a story and see how the video responds.`,
  publisher: siteConfig.legalDeveloperName,
  alternates: { canonical: "/" },
  icons: { icon: "/brand/pixopixo-app-icon.svg", apple: "/brand/pixopixo-app-icon.svg" },
  openGraph: { title: "Pixopixo — The future is playable.", description: "Videos you don’t just watch.", url: "/", type: "website", siteName: "Pixopixo", images: [{ url: "/og-pixopixo.png", width: 1200, height: 630, alt: "Pixopixo — The future is playable." }] },
  twitter: { card: "summary_large_image", title: "Pixopixo — The future is playable.", description: "Videos you don’t just watch.", images: ["/og-pixopixo.png"] },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
