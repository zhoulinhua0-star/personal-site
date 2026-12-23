import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { identity, site } from "@/data/personal";
import { articleDate, articlePath, writing, type ArticleBlock, type ArticleFigure } from "@/data/writing";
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

const INLINE = /==(.+?)==|\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;

/** Renders ==marked text== and [links](https://…) inside a paragraph. */
function inline(text: string) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(INLINE)) {
    parts.push(text.slice(last, match.index));
    parts.push(
      match[1] ? (
        <mark key={match.index}>{match[1]}</mark>
      ) : (
        <a key={match.index} href={match[3]} target="_blank" rel="noopener noreferrer">
          {match[2]}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ),
    );
    last = match.index + match[0].length;
  }
  parts.push(text.slice(last));
  return parts;
}

function Figure({ block }: { block: ArticleFigure }) {
  return (
    <figure className={styles.figure}>
      <div className={styles.figureHead}>
        <span className="label label-accent">{block.figure}</span>
        <span className="label">{block.source}</span>
      </div>
      <dl className={styles.totals}>
        {block.totals.map(({ label, value, marked }) => (
          <div key={label}>
            <dt className="label">{label}</dt>
            <dd>{marked ? <mark>{value}</mark> : value}</dd>
          </div>
        ))}
      </dl>
      <div className={styles.lists}>
        {block.lists.map(({ title, rows }) => {
          const max = Math.max(...rows.map((row) => row.value));
          return (
            <div key={title}>
              <p className="label">{title}</p>
              <ul>
                {rows.map(({ label, value }) => (
                  <li key={label}>
                    {label}
                    <span aria-hidden="true" style={{ "--share": `${(value / max) * 100}%` } as React.CSSProperties} />
                    <b>{value}</b>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
      <figcaption>{block.note}</figcaption>
      {block.receipt && (
        <details className={styles.receipt}>
          <summary>View the raw dashboard</summary>
          {/* At phone width the dashboard's text is too small to read, so the
              image opens at full size, as the project gallery's shots do. */}
          <a
            href={block.receipt.src} target="_blank" rel="noopener noreferrer"
            aria-label={`Open the full-size image in a new tab: ${block.receipt.alt}`}
          >
            <Image
              src={block.receipt.src} alt={block.receipt.alt}
              width={block.receipt.width} height={block.receipt.height}
              sizes="(min-width: 48rem) 40rem, 92vw"
            />
          </a>
        </details>
      )}
    </figure>
  );
}

function Prose({ blocks }: { blocks: ArticleBlock[] }) {
  return blocks.map((block, index) => {
    if (typeof block === "string") return <p key={index}>{inline(block)}</p>;
    if (Array.isArray(block)) {
      return (
        <ul key={index}>
          {block.map((item) => <li key={item}>{inline(item)}</li>)}
        </ul>
      );
    }
    if ("quote" in block) {
      return (
        <figure key={index} className={styles.quote}>
          <blockquote>“{block.quote}”</blockquote>
          <figcaption className="label">{block.by}</figcaption>
        </figure>
      );
    }
    return <Figure key={index} block={block} />;
  });
}

/** The readable words in a block, for the reading-time estimate. */
function blockText(block: ArticleBlock) {
  if (typeof block === "string") return block;
  if (Array.isArray(block)) return block.join(" ");
  return "quote" in block ? block.quote : block.note;
}

export default async function ArticlePage({ params }: Props) {
  const article = await getArticle(params);
  const { intro, sections, title, date } = article;
  const words = [...intro, ...sections.flatMap((section) => section.blocks)]
    .map(blockText).join(" ").trim().split(/\s+/).length;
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
          <Link className="inline-flex min-h-11 items-center gap-2 text-ui text-ink-2 hover:text-accent" href="/#writing">
            <span aria-hidden="true">←</span> Back to writing
          </Link>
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
            <Image
              src={article.cover} alt={article.coverAlt}
              width={article.coverSize?.width ?? 560} height={article.coverSize?.height ?? 350}
              loading="eager" fetchPriority="high" className="w-full rounded-md shadow-shot"
            />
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
