import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import "./home3.css";
import { VisitTracker } from "@/components/VisitTracker";
import { NavigationProgress } from "@/components/NavigationProgress";
import { getQ4AnnouncementBootstrapScript } from "@/components/home3/layout/q4AnnouncementConfig";
import { inter, playfair } from "./fontDefinitions";
import { SiteStructuredData } from "@/components/seo/SiteStructuredData";
import { RouteStructuredData } from "@/components/seo/RouteStructuredData";

export const metadata: Metadata = {
  metadataBase: new URL("https://apexbatch.com"),
  title: "Apex Batch | Precision Manufacturing, Intelligent Living",
  description:
    "Your partner for high-precision batch manufacturing. CNC machining, sheet metal, injection molding, and more with ISO-certified quality.",
  icons: {
    icon: "https://apex-batch-images.s3.us-east-1.amazonaws.com/favicon.png",
    shortcut: "https://apex-batch-images.s3.us-east-1.amazonaws.com/favicon.png",
    apple: "https://apex-batch-images.s3.us-east-1.amazonaws.com/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-q4-announcement="hidden" data-q4-project-support="hidden" suppressHydrationWarning className={`${inter.variable} ${playfair.variable}`}>
      <head>
        {/* GTM is intentionally lazy. Do not preconnect: a deferred tag should not compete with LCP resources. */}
        <Script id="gtm" strategy="lazyOnload">
          {`(function () {
  window.dataLayer = window.dataLayer || [];
  function loadTags() {
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-TSZLBQMG';
    document.head.appendChild(script);
  }

  if (window.location.pathname.replace(/\\/$/, '') !== '/cnc-milling') {
    loadTags();
    return;
  }

  // Give the milling page time to hydrate. Start earlier when a visitor interacts.
  const events = ['pointerdown', 'keydown', 'scroll'];
  const timer = window.setTimeout(start, 3000);
  function start() {
    window.clearTimeout(timer);
    events.forEach(type => window.removeEventListener(type, start, true));
    loadTags();
  }
  events.forEach(type => window.addEventListener(type, start, { capture: true, passive: true }));
})();`}
        </Script>
        <Script id="q4-announcement-state" strategy="beforeInteractive">
          {getQ4AnnouncementBootstrapScript()}
        </Script>
      </head>
      <body className="antialiased home3-root" suppressHydrationWarning>
        <SiteStructuredData />
        <RouteStructuredData />
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-TSZLBQMG"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <VisitTracker />
        <NavigationProgress />
        {children}
      </body>
    </html>
  );
}
