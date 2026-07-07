import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import { SiteShell } from "@/components/SiteShell";
import { absoluteUrl, organizationJsonLd, siteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Fair Haven Multi Resources Limited | Multi-Sector Business Services in Nigeria",
  description: "FHMR® delivers facility management, real estate, agriculture, mining, solar energy, consultancy, supply, and compliance-led business services across Nigeria.",
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "Fair Haven Multi Resources Limited",
    description: "Multi-sector business services across Nigeria.",
    type: "website",
    url: siteUrl,
    siteName: "FHMR®",
    images: [{ url: absoluteUrl("/og.png"), width: 1200, height: 633, alt: "Fair Haven Multi Resources Limited" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Fair Haven Multi Resources Limited",
    description: "Multi-sector business services across Nigeria.",
    images: [absoluteUrl("/og.png")]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
        <Providers>
          <SiteShell>{children}</SiteShell>
        </Providers>
      </body>
    </html>
  );
}
