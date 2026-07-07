export type LocalArticle = {
  source: "local";
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  category?: string;
  author?: string;
  image?: string;
  body: string;
  html: string;
  timestamp: number;
};
