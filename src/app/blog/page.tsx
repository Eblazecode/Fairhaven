import { BlogListPage } from "@/components/BlogPages";
import { getLocalArticles } from "@/lib/localArticles";

export default function BlogPage() {
  return <BlogListPage localArticles={getLocalArticles()} />;
}
