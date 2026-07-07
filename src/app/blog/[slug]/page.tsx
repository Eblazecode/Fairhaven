import { LocalArticleDetail } from "@/components/BlogPages";
import { DetailPage } from "@/components/PublicSections";
import { getLocalArticleBySlug } from "@/lib/localArticles";
import { absoluteUrl, apiUrl, siteUrl } from "@/lib/seo";
import type { Metadata } from "next";

async function getApiPost(slug: string) {
  try {
    const response = await fetch(`${apiUrl}/posts/${slug}`, { cache: "no-store" });
    if (!response.ok) return null;
    const data = await response.json();
    return data?.item || null;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const localArticle = getLocalArticleBySlug(params.slug);
  if (localArticle) {
    return {
      title: `${localArticle.title} | FHMR® Insights`,
      description: localArticle.excerpt,
      alternates: { canonical: `/blog/${localArticle.slug}` },
      openGraph: {
        title: localArticle.title,
        description: localArticle.excerpt,
        type: "article",
        url: absoluteUrl(`/blog/${localArticle.slug}`),
        images: localArticle.image ? [{ url: localArticle.image }] : [{ url: absoluteUrl("/og.png"), width: 1200, height: 633 }]
      },
      twitter: {
        card: "summary_large_image",
        title: localArticle.title,
        description: localArticle.excerpt,
        images: [localArticle.image || absoluteUrl("/og.png")]
      }
    };
  }

  const post = await getApiPost(params.slug);
  return {
    title: post?.seo?.metaTitle || (post?.title ? `${post.title} | FHMR® Insights` : "FHMR® Insight"),
    description: post?.seo?.metaDescription || post?.summary || "Read practical insights from Fair Haven Multi Resources Limited.",
    alternates: { canonical: `/blog/${params.slug}` },
    openGraph: {
      title: post?.title || "FHMR® Insight",
      description: post?.summary || "Read practical insights from Fair Haven Multi Resources Limited.",
      type: "article",
      url: absoluteUrl(`/blog/${params.slug}`),
      images: post?.coverImage ? [{ url: post.coverImage }] : [{ url: absoluteUrl("/og.png"), width: 1200, height: 633 }]
    }
  };
}

export default async function BlogDetail({ params }: { params: { slug: string } }) {
  const localArticle = getLocalArticleBySlug(params.slug);
  if (localArticle) {
    const articleJsonLd = {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: localArticle.title,
      description: localArticle.excerpt,
      image: localArticle.image || absoluteUrl("/og.png"),
      author: { "@type": "Organization", name: localArticle.author || "FHMR Admin" },
      publisher: { "@type": "Organization", name: "Fair Haven Multi Resources Limited", logo: { "@type": "ImageObject", url: absoluteUrl("/images/logo-enhanced.png") } },
      datePublished: localArticle.timestamp ? new Date(localArticle.timestamp).toISOString() : undefined,
      mainEntityOfPage: absoluteUrl(`/blog/${localArticle.slug}`)
    };

    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
        <LocalArticleDetail article={localArticle} />
      </>
    );
  }

  const post = await getApiPost(params.slug);
  const postJsonLd = post
    ? {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: post.title,
        description: post.summary,
        image: post.coverImage || absoluteUrl("/og.png"),
        author: { "@type": "Organization", name: post.author || "FHMR Admin" },
        publisher: { "@type": "Organization", name: "Fair Haven Multi Resources Limited", logo: { "@type": "ImageObject", url: absoluteUrl("/images/logo-enhanced.png") } },
        datePublished: post.createdAt,
        dateModified: post.updatedAt,
        mainEntityOfPage: `${siteUrl}/blog/${params.slug}`
      }
    : null;

  return (
    <>
      {postJsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(postJsonLd) }} />}
      <DetailPage resource="posts" slug={params.slug} />
    </>
  );
}
