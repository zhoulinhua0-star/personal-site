import { deepseekV3 } from "@/content/writing/deepseek-v3";

type Inline = string | { text: string; style: "bold" | "italic" } | { text: string; href: string };
export type Paragraph = string | Inline[];
export type ArticleBlock = Paragraph | { items: Paragraph[] };

export type Article = {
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

export function articleWordCount({ intro, sections }: Article) {
  const blocks = [...intro, ...sections.flatMap((section) => section.blocks)];
  return blocks
    .flatMap((block) => typeof block === "object" && "items" in block ? block.items : [block])
    .map((paragraph) => typeof paragraph === "string" ? paragraph :
      paragraph.map((part) => typeof part === "string" ? part : part.text).join(""))
    .join(" ").match(/\S+/g)?.length ?? 0;
}
