"use client";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { Cta, PageHero } from "./PublicSections";
import { Loader } from "./Loader";
import { Reveal } from "./Reveal";
import { SmartImage } from "./SmartImage";
import { useListQuery } from "@/store/api";
import type { LocalArticle } from "@/lib/articleTypes";

type BlogCard = {
  source: "local" | "api";
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category?: string;
  author?: string;
  date?: string;
  image?: string;
  timestamp: number;
};

function normalizeApiPost(post: any): BlogCard {
  const timestamp = post.createdAt ? Date.parse(post.createdAt) : 0;
  return {
    source: "api",
    id: post._id || post.slug,
    title: post.title,
    slug: post.slug,
    excerpt: post.summary || "",
    category: post.category,
    author: post.author,
    date: post.createdAt ? new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(new Date(post.createdAt)) : "",
    image: post.coverImage,
    timestamp: Number.isNaN(timestamp) ? 0 : timestamp
  };
}

function normalizeLocalArticle(article: LocalArticle): BlogCard {
  return {
    source: "local",
    id: `local-${article.slug}`,
    title: article.title,
    slug: article.slug,
    excerpt: article.excerpt,
    category: article.category,
    author: article.author,
    date: article.date,
    image: article.image,
    timestamp: article.timestamp
  };
}

export function BlogListPage({ localArticles }: { localArticles: LocalArticle[] }) {
  const { data, isLoading } = useListQuery({ resource: "posts", params: "limit=50" });
  const localPosts = localArticles.map(normalizeLocalArticle);
  const localSlugs = new Set(localPosts.map((post) => post.slug));
  const apiPosts = (data?.items || []).map(normalizeApiPost).filter((post: BlogCard) => !localSlugs.has(post.slug));
  const posts = [...localPosts, ...apiPosts].sort((a, b) => b.timestamp - a.timestamp);

  return (
    <>
      <PageHero
        title="Blog & Insights"
        eyebrow="Latest Thinking"
        description="Explore practical insights on facility management, real estate, agriculture, compliance, operations, and multi-sector service delivery in Nigeria."
        image="/images/fhmr-hero-consultancy.png"
      />
      <section className="section bg-lightbg">
        <div className="container">
          {isLoading && posts.length === 0 ? (
            <Loader />
          ) : (
            <div className="grid gap-6 md:grid-cols-3">
              {posts.map((post, index) => (
                <Reveal key={`${post.source}-${post.id}`} delay={index * 0.04}>
                  <Link href={`/blog/${post.slug}`} className="card block h-full overflow-hidden transition hover:-translate-y-1">
                    <div className="relative h-56 bg-white">
                      <SmartImage src={post.image} alt={post.title} fill className="object-cover" />
                    </div>
                    <div className="p-6">
                      <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[.12em] text-teal">
                        {post.category && <span>{post.category}</span>}
                        <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] text-muted">{post.source === "local" ? "FHMR Editorial" : "FHMR Admin"}</span>
                      </div>
                      <h2 className="text-xl font-black leading-snug text-navy">{post.title}</h2>
                      <p className="mt-3 text-sm leading-6 text-muted">{post.excerpt}</p>
                      <div className="mt-5 flex items-center justify-between text-sm text-muted">
                        <span>{post.date}</span>
                        <span className="font-bold text-teal">Read <FontAwesomeIcon icon={faArrowRight} /></span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export function LocalArticleDetail({ article }: { article: LocalArticle }) {
  return (
    <>
      <PageHero title={article.title} eyebrow={article.category || "FHMR Editorial"} description={article.excerpt} image={article.image} />
      <section className="section bg-white">
        <div className="container grid gap-10 md:grid-cols-[1fr_320px]">
          <article>
            <div className="mb-8 flex flex-wrap gap-3 text-sm font-semibold text-muted">
              {article.author && <span>By {article.author}</span>}
              {article.date && <span>{article.date}</span>}
            </div>
            <div className="prose-fhmr max-w-none" dangerouslySetInnerHTML={{ __html: article.html }} />
          </article>
          <aside className="card h-fit p-6">
            <h3 className="font-black text-navy">Discuss This Insight</h3>
            <p className="mt-3 text-sm leading-6 text-muted">Speak with FHMR® about operational requirements, compliance, and delivery scope.</p>
            <Link href="/book-appointment" className="mt-5 inline-block rounded bg-teal px-5 py-3 font-bold text-white">Book Appointment</Link>
          </aside>
        </div>
      </section>
      <Cta />
    </>
  );
}
