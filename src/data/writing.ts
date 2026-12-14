import { deepseekV3 } from "@/content/writing/deepseek-v3";

// A paragraph is a string. A list is an array of its items.
export type ArticleBlock = string | string[];

type Article = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  cover: string;
  coverAlt: string;
  xUrl?: string;
  intro: ArticleBlock[];
  sections: { id: string; title: string; blocks: ArticleBlock[] }[];
};

export const writing: { archive: string; articles: Article[] } = {
  archive: "https://x.com/LinhuaZhouappx/articles",
  articles: [deepseekV3],
};

export function articlePath(slug: string) {
  return `/writing/${slug}/`;
}

export function articleDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
  });
}
