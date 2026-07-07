import { HomePage } from "@/components/PublicSections";
import { getLocalArticles } from "@/lib/localArticles";

export default function Page() {
  return <HomePage localArticles={getLocalArticles()} />;
}
