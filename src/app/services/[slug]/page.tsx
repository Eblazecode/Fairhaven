import type { Metadata } from "next";
import { ServiceDetailPage } from "@/components/ServiceDetailPage";
import { absoluteUrl } from "@/lib/seo";

const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

async function getService(slug: string) {
  try {
    const response = await fetch(`${apiUrl}/services/${slug}`, { cache: "no-store" });
    if (!response.ok) return null;
    const data = await response.json();
    return data?.item || null;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const service = await getService(params.slug);
  const title = service?.seo?.metaTitle || (service?.title ? `${service.title} | FHMR®` : "FHMR® Service");
  const description = service?.seo?.metaDescription || service?.summary || "Explore FHMR® service capabilities and delivery process.";
  const image = service?.seo?.ogImage || service?.heroImage;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: image ? [image] : undefined
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : undefined
    }
  };
}

export default async function ServiceDetail({ params }: { params: { slug: string } }) {
  const service = await getService(params.slug);
  const serviceJsonLd = service
    ? {
        "@context": "https://schema.org",
        "@type": "Service",
        name: service.title,
        description: service.summary,
        image: service.heroImage || absoluteUrl("/og.png"),
        provider: {
          "@type": "Organization",
          name: "Fair Haven Multi Resources Limited",
          url: absoluteUrl("/")
        },
        areaServed: "Nigeria",
        serviceType: service.title,
        audience: (service.industries || []).map((industry: string) => ({ "@type": "Audience", audienceType: industry }))
      }
    : null;

  return (
    <>
      {serviceJsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />}
      <ServiceDetailPage slug={params.slug} />
    </>
  );
}
