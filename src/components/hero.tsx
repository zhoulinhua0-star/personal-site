import Link from "next/link";
import { hero, identity, links } from "@/data/personal";
import { BookingDialog } from "./booking-dialog";
import { CommandDeck } from "./command-deck";
import { ArrowUpRight } from "./icons";
import { LinkStrip } from "./link-strip";
import { Skyline } from "./skyline";

export function Hero() {
  return (
    <section id="top" className="home-intro relative isolate overflow-hidden">
      <CommandDeck />
      <div className="shell relative z-[1]">
        <p className="label">{identity.role}</p>
        <div className="intro-grid">
          <div>
            {/* The name is one unsplit text node: the entrance is a marker swipe
                that runs across the whole headline, so nothing here needs to be
                cut into per-word spans. The screen-reader copy carries the real
                name; the visual copy is the one the marker paints. */}
            <h1 data-hero-reveal className="display flex flex-wrap items-baseline gap-[0.18em]">
              <span className="sr-only">{identity.name}</span>
              <span aria-hidden="true" data-hero-sweep>{identity.name}</span>
              {identity.nameAlt ? (
                <span className="intro-signature" lang="zh-Hans">
                  <span aria-hidden="true">/</span>
                  {identity.nameAlt}
                </span>
              ) : null}
            </h1>
            <p className="intro-copy">{hero.intro}</p>
            <div className="mt-5.5 flex flex-wrap items-center gap-3 sm:gap-x-5">
              <BookingDialog
                booking={hero.booking}
                email={links.find((link) => link.kind === "email")?.handle}
              />
              <p className="inline-flex items-center gap-2 text-ui text-ink-3 sm:gap-2.5">
                <span className="pulse size-1.5 shrink-0 rounded-full bg-accent" />
                {hero.status}
              </p>
            </div>
          </div>
          <dl className="intro-now">
            {hero.now.map((row) => (
              <div key={row.label} className="border-t border-line">
                <dt className="label mb-2">{row.label}</dt>
                <dd className="text-body-xs leading-relaxed text-ink-2">
                  {row.href?.startsWith("/") ? (
                    <Link href={row.href} className="font-medium text-ink underline decoration-line-2 underline-offset-4 hover:text-accent">
                      {row.value}
                    </Link>
                  ) : row.href ? (
                    <a href={row.href} target="_blank" rel="noreferrer noopener" className="text-ink hover:text-accent">
                      <span className="link-underline">{row.value}</span>
                      <ArrowUpRight className="ml-1 inline-block size-3.5 align-[-2px]" />
                    </a>
                  ) : row.value}
                  {row.detail && ` · ${row.detail}`}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <LinkStrip className="intro-links max-[500px]:grid max-[500px]:grid-cols-3 max-[500px]:gap-x-3" />
      </div>
      <Skyline />
    </section>
  );
}
