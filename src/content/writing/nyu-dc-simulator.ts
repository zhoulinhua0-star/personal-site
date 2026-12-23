import type { ArticleBlock } from "@/data/writing";

// Figures below are from Cloudflare Web Analytics for notnyudc.com: the
// "Last 24 hours" view on Dec 22, 2026, with bots excluded. Update them only
// from a new export, and change `source` to match.
const firstDay: ArticleBlock = {
  figure: "Fig. 1 — First day",
  source: "Cloudflare Web Analytics · Dec 22, 2026",
  totals: [
    { label: "Visits", value: "89", marked: true },
    { label: "Page views", value: "113" },
    { label: "Countries", value: "10" },
  ],
  lists: [
    {
      title: "Visits by country",
      rows: [
        { label: "United States", value: 62 },
        { label: "China", value: 8 },
        { label: "France", value: 4 },
        { label: "Hong Kong", value: 4 },
        { label: "Japan", value: 3 },
        { label: "South Korea", value: 3 },
        { label: "Netherlands", value: 2 },
        { label: "Singapore", value: 1 },
        { label: "Canada", value: 1 },
        { label: "Nigeria", value: 1 },
      ],
    },
    {
      title: "Visits by referrer",
      rows: [
        { label: "Instagram", value: 46 },
        { label: "Direct", value: 40 },
        { label: "t.co", value: 2 },
        { label: "Bing", value: 1 },
      ],
    },
  ],
  note: "24 hours, bots excluded. Visits are sessions, not unique people. Instagram combines instagram.com (44) and l.instagram.com (2).",
  receipt: {
    src: "/projects/nyu-dc-simulator/cloudflare-first-day.webp",
    alt: "The Cloudflare Web Analytics dashboard for notnyudc.com: a world map and list of visits by country, led by the United States with 62, and visits by referrer, led by instagram.com with 44",
    width: 1600,
    height: 877,
  },
};

export const nyuDcSimulator = {
  slug: "nyu-dc-simulator",
  title: "A game for one group chat",
  date: "2026-12-22",
  summary:
    "I built NYU DC Simulator in a day and shared it in my cohort’s group chat. In its first day it logged 89 visits from 10 countries.",
  cover: "/projects/nyu-dc-simulator/main.webp",
  coverSize: { width: 1523, height: 784 },
  coverAlt:
    "NYU DC Simulator: a character in a purple jacket stands outside the glass entrance of NYU Washington, DC at night, with a minimap in the corner",
  intro: [
    `I made NYU DC Simulator in a day. I got there by persistent clanking: prompt, break it, prompt again, until the thing ran.`,
  ],
  sections: [
    {
      id: "what-it-is",
      title: "What it is",
      blocks: [
        `It is a browser game set in our building at 1307 L Street NW, nine floors up and three down. You can walk around it alone or with other people online, and you can customize your character. It lives at [notnyudc.com](https://notnyudc.com).`,
      ],
    },
    {
      id: "what-happened",
      title: "What happened",
      blocks: [
        `I dropped the link in my NYU DC freshman cohort’s Instagram group chat. In the first day the site logged ==89 visits== and 113 page views from 10 countries, and about half of those visits came straight from Instagram.`,
        firstDay,
        {
          quote: "Great game tho me and [a friend] played it for like an hour",
          by: "A classmate, in the group chat",
        },
      ],
    },
    {
      id: "why-it-counts",
      title: "Why this one counts",
      blocks: [
        `These are small numbers. They are also the first ones I have that came from people I know, using something I made, because they wanted to.`,
        `I built it in a day and the people around me had fun with it. I want to do more of that.`,
      ],
    },
  ] satisfies { id: string; title: string; blocks: ArticleBlock[] }[],
};
