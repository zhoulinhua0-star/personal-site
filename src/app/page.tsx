import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/hero";
import { HomeWork } from "@/components/home-work";
import { ExperimentList } from "@/components/experiment-list";
import { ArrowUpRight } from "@/components/icons";
import { articleDate, articlePath, writing } from "@/data/writing";
import { Section } from "@/components/section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { identity, links, site } from "@/data/personal";

const github = links.find((link) => link.kind === "github");

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: identity.name,
  alternateName: identity.nameAlt || undefined,
  url: site.url,
  description: site.description,
  jobTitle: "Software Engineer",
};

export default function HomePage() {
  return (
    <>
      <SiteHeader current="/" />
      <main id="main" className="editorial-home">
        <Hero />
        <Section id="selected-work" className={github ? "pb-4" : undefined} number="01" label="Selected work" title="Things I’ve built." aside={<Link className="editorial-link" href="/projects/">All projects <span aria-hidden="true">→</span></Link>}>
          <HomeWork />
          {github && (
            <a
              href={github.href}
              target="_blank"
              rel="noreferrer noopener"
              className="more-github mx-auto flex min-h-11 w-fit items-center gap-1.5 text-body-sm font-semibold text-accent hover:text-accent-deep focus-visible:text-accent-deep"
            >
              <span className="underline decoration-1 underline-offset-4">More on GitHub</span>
              <ArrowUpRight className="size-4.5" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </Section>
        <Section id="small-things" number="02" label="Experiments & open source" title="Small things, shared." aside={<Link className="editorial-link" href="/experiments/">All experiments <span aria-hidden="true">→</span></Link>}>
          <ExperimentList limit={3} />
        </Section>
        <Section
          id="writing"
          number="03"
          label="Writing"
          title="What I’m learning."
          aside={
            <a className="editorial-link" href={writing.archive} target="_blank" rel="noopener noreferrer">
              All articles on X <ArrowUpRight />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          }
        >
          <ul className="work-list">
            {writing.articles.map((article, index) => (
              <li key={article.slug}>
                <article className={index === 0 ? "work-row pt-0" : "work-row"}>
                  <div className="work-shot">
                    <ViewTransition name={`article-${article.slug}`} share="article-cover" default="none">
                      <Image src={article.cover} alt={article.coverAlt} width={560} height={350} />
                    </ViewTransition>
                  </div>
                  <div className="work-body">
                    <time className="label" dateTime={article.date}>{articleDate(article.date)}</time>
                    <h3 className="work-title text-balance">{article.title}</h3>
                    <p className="mt-3 max-w-reading text-body-sm leading-relaxed text-ink-2">{article.summary}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-x-6">
                      <Link className="work-link editorial-link items-center font-semibold" href={articlePath(article.slug)}>
                        Read article <span aria-hidden="true">→</span>
                        <span className="sr-only"> — {article.title}</span>
                      </Link>
                      {article.xUrl && (
                        <a
                          className="editorial-link relative z-2"
                          href={article.xUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Read on X <ArrowUpRight />
                          <span className="sr-only"> — {article.title} (opens in a new tab)</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </Section>
      </main>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
    </>
  );
}
