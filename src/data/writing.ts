import { deepseekV3 } from "@/content/writing/deepseek-v3";
import { nyuDcSimulator } from "@/content/writing/nyu-dc-simulator";

/** A pulled quotation with its attribution. */
export type ArticleQuote = { quote: string; by: string };

/** A sourced set of numbers: headline totals, then ranked lists drawn as bars. */
export type ArticleFigure = {
  figure: string;
  /** Where the numbers come from and when they were read. */
  source: string;
  /** `marked` puts the marker swipe behind one value. Use it once. */
  totals: { label: string; value: string; marked?: true }[];
  lists: { title: string; rows: { label: string; value: number }[] }[];
  note: string;
  /** The original screenshot, kept behind a disclosure. */
  receipt?: { src: string; alt: string; width: number; height: number };
};

// A paragraph is a string. A list is an array of its items. In either,
// ==text== is marked and [text](https://…) is a link.
export type ArticleBlock = string | string[] | ArticleQuote | ArticleFigure;

type Article = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  cover: string;
  /** The cover's pixel size when it is not 560×350, so the article page
   *  reserves the right space before the image loads. */
  coverSize?: { width: number; height: number };
  coverAlt: string;
  xUrl?: string;
  intro: ArticleBlock[];
  sections: { id: string; title: string; blocks: ArticleBlock[] }[];
};

export const writing: { archive: string; articles: Article[] } = {
  archive: "https://x.com/LinhuaZhouappx/articles",
  articles: [nyuDcSimulator, deepseekV3],
};

export function articlePath(slug: string) {
  return `/writing/${slug}/`;
}

export function articleDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
  });
}
