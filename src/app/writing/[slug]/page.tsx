import { ViewTransition } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { identity, site } from "@/data/personal";
import { articleDate, articlePath, articleWordCount, writing, type ArticleBlock, type Paragraph } from "@/data/writing";
import styles from "./article.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return writing.articles.map(({ slug }) => ({ slug }));
}

async function getArticle(params: Props["params"]) {
  const { slug } = await params;
  return writing.articles.find((article) => article.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, title, summary: description, date } = await getArticle(params);
  const url = articlePath(slug);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article", url, title, description, publishedTime: date,
      siteName: identity.name, authors: [identity.name], images: [site.ogImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [site.ogImage] },
  };
}

function InlineText({ content }: { content: Paragraph }) {
  if (typeof content === "string") return content;
  return content.map((part, index) => {
    if (typeof part === "string") return part;
    if ("href" in part) {
      return (
        <a key={index} href={part.href} target="_blank" rel="noopener noreferrer"
          aria-label={`${part.text} (opens in a new tab)`}>
          {part.text}
        </a>
      );
    }
    return part.style === "bold" ? <strong key={index}>{part.text}</strong> : <em key={index}>{part.text}</em>;
  });
}

function Prose({ blocks }: { blocks: ArticleBlock[] }) {
  return blocks.map((block, index) => typeof block === "object" && "items" in block ? (
    <ul key={index}>
      {block.items.map((item, i) => <li key={i}><InlineText content={item} /></li>)}
    </ul>
  ) : (
    <p key={index}><InlineText content={block} /></p>
  ));
}

function ReadingOptions() {
  return (
    <fieldset className={styles.options}>
      <legend className="sr-only">Reading preferences</legend>
      <label>
        <input type="checkbox" className="sr-only" name="serif" />
        Serif
      </label>
      {["Small", "Default", "Large"].map((size) => (
        <label key={size}>
          <input type="radio" name="text-size" className="sr-only" value={size}
            defaultChecked={size === "Default"} aria-label={`${size} text`} />
          <span aria-hidden="true">A</span>
        </label>
      ))}
    </fieldset>
  );
}

export default async function ArticlePage({ params }: Props) {
  const article = await getArticle(params);
  const { intro, sections, title, date } = article;
  const words = articleWordCount(article);
  const contents = (
    <>
      <ol>
        {sections.map(({ id, title }, index) => (
          <li key={id}>
            <a href={`#${id}`}>
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              {title}
            </a>
          </li>
        ))}
      </ol>
      {article.xUrl && (
        <a href={article.xUrl} className="editorial-link mt-3" target="_blank" rel="noopener noreferrer">
          Read on X <ArrowUpRight />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      )}
    </>
  );
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description: article.summary,
    author: { "@type": "Person", name: identity.name, url: site.url },
    datePublished: date,
    mainEntityOfPage: site.url + articlePath(article.slug),
    image: site.url + article.cover,
    wordCount: words,
  };

  return (
    <>
      <SiteHeader />
      <main id="main" className="shell article-reader">
        <article className={styles.article}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Link className="group inline-flex min-h-11 items-center gap-2 text-ui text-ink-2 transition-colors hover:text-accent" href="/#writing">
              <span aria-hidden="true" className="transition-transform group-hover:-translate-x-1">←</span>
              <span className="link-underline">Back to writing</span>
            </Link>
            <ReadingOptions />
          </div>
          <header className={styles.masthead}>
            <div>
              <h1 className="text-balance">
                {title.split(/(\S+-\S+)/).map((part, index) =>
                  part.includes("-") ? <span className="inline-block max-w-full" key={index}>{part}</span> : part
                )}
              </h1>
              <div className={styles.byline}>
                <span className="font-medium text-ink">{identity.name}</span>
                <time dateTime={date}>{articleDate(date)}</time>
                <span>{Math.ceil(words / 225)} min read</span>
              </div>
            </div>
            <ViewTransition name={`article-${article.slug}`} share="article-cover" default="none">
              <Image
                src={article.cover} alt={article.coverAlt} width={560} height={350}
                loading="eager" fetchPriority="high" className="w-full rounded-md shadow-shot"
              />
            </ViewTransition>
          </header>
          <div className={styles.layout}>
            {sections.length > 1 && (
              <nav aria-label="In this article" className={styles.contents}>
                <details className="lg:hidden">
                  <summary className="label cursor-pointer py-3.5">In this article</summary>
                  {contents}
                </details>
                <div className="hidden lg:block">
                  <p className="label">In this article</p>
                  {contents}
                </div>
              </nav>
            )}
            <div className={styles.prose}>
              <Prose blocks={intro} />
              {sections.map(({ id, title, blocks }, index) => (
                <section key={id} aria-labelledby={id}>
                  <h2 id={id}>
                    <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                    {title}
                  </h2>
                  <Prose blocks={blocks} />
                </section>
              ))}
              <Link href="/#writing" className="editorial-link mt-10">
                <span aria-hidden="true">←</span> Back to writing
              </Link>
            </div>
          </div>
        </article>
      </main>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
