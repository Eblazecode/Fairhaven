import { getLocalArticles } from "./localArticles";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://fairheaven.org").replace(/\/$/, "");
export const apiUrl = process.env.NEXT_PUBLIC_API_URL || "https://fairhaven-backend.vercel.app/api";

export const staticPages = [
  "",
  "/about",
  "/services",
  "/certifications",
  "/partners",
  "/blog",
  "/gallery",
  "/careers",
  "/book-appointment",
  "/contact",
  "/faq",
  "/privacy-policy",
  "/terms-of-service"
];

export type SeoItem = {
  slug: string;
  updatedAt?: string;
  createdAt?: string;
};

export async function fetchApiItems(resource: "services" | "posts") {
  try {
    const response = await fetch(`${apiUrl}/${resource}?limit=100`, {
      next: { revalidate: 3600 }
    });
    if (!response.ok) return [] as SeoItem[];
    const data = await response.json();
    return (data?.items || []) as SeoItem[];
  } catch {
    return [] as SeoItem[];
  }
}

export function absoluteUrl(path: string) {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export function localArticleUrls() {
  return getLocalArticles().map((article) => ({
    url: absoluteUrl(`/blog/${article.slug}`),
    lastModified: article.timestamp ? new Date(article.timestamp) : new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.75
  }));
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "Fair Haven Multi Resources Limited",
        alternateName: "FHMR®",
        url: siteUrl,
        logo: absoluteUrl("/images/logo-enhanced.png"),
        email: "contactfhmr@gmail.com",
        telephone: "09169212222",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Block A3, Ambassador Albert I Osakwe House, No 1473, Inner Block Street",
          addressLocality: "Central Area",
          addressRegion: "Abuja",
          addressCountry: "NG"
        },
        areaServed: "Nigeria",
        sameAs: []
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Fair Haven Multi Resources Limited",
        publisher: { "@id": `${siteUrl}/#organization` },
        inLanguage: "en-NG"
      },
      {
        "@type": "LocalBusiness",
        "@id": `${siteUrl}/#localbusiness`,
        name: "Fair Haven Multi Resources Limited",
        url: siteUrl,
        image: absoluteUrl("/og.png"),
        telephone: "09169212222",
        email: "contactfhmr@gmail.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Block A3, Ambassador Albert I Osakwe House, No 1473, Inner Block Street",
          addressLocality: "Central Area",
          addressRegion: "Abuja",
          addressCountry: "NG"
        }
      }
    ]
  };
}
