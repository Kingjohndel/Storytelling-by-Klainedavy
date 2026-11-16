import ClosingFit from '../components/ClosingFit';
import type { Metadata } from "next";
import "./globals.css";
import { Header, Footer, RevealObserver } from '../components/SiteChrome';
import { business } from '../lib/content';
import CursorTrail from '../components/CursorTrail';

export const metadata: Metadata = {
  metadataBase: new URL(business.url),
  title: { default: business.name + ' — A living photographic journal', template: '%s | ' + business.name },
  description: "The people, the feeling, and the little things. A photographic journal by Storytelling By KlaineDavy. Design preview with illustrative imagery.",
  openGraph: { type: 'website', siteName: business.name, images: [{url:'/images/hero.webp',width:1600,height:680,alt:'Illustrative photography website preview'}] },
  twitter: {card:'summary_large_image'},
  robots: {index: !business.previewMode, follow: !business.previewMode},
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body data-preview={business.previewMode}><Header />{children}<Footer /><ClosingFit /><RevealObserver /><CursorTrail /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type':'Organization', name:business.name, url:business.url, sameAs:[business.facebook] }).replace(/</g,'\\u003c') }} /></body>
    </html>
  );
}

