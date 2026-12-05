export type Post = { slug: string; title: string; description: string; date: string; sections: { heading: string; body: string }[] };

export const posts: Post[] = [
  {
    slug: "website-brief-checklist", title: "What to prepare before hiring a web developer", date: "2026-12-05",
    description: "A short checklist that makes quotes more accurate and projects smoother.",
    sections: [
      { heading: "Name one goal", body: "Decide what a visitor should do: call, book, buy or ask for a quote. Every page decision becomes easier." },
      { heading: "Gather real material", body: "Collect your logo, photos, service list, any prices you are willing to publish and the questions customers ask most." },
      { heading: "Agree who decides", body: "Pick one person to approve work. Feedback from many directions is a common cause of delay." },
      { heading: "Ask about ownership", body: "Confirm in writing who owns the domain, hosting account, code and content." },
    ],
  },
  {
    slug: "why-websites-feel-slow", title: "Why your website feels slow, and what to fix first", date: "2026-12-05",
    description: "The usual causes of a sluggish site, in an order worth checking.",
    sections: [
      { heading: "Oversized images", body: "A photo straight from a camera can outweigh the rest of the page. Resize it and serve a modern format." },
      { heading: "Too many third-party scripts", body: "Chat widgets, trackers and embeds add up. Remove what nobody looks at." },
      { heading: "Content hidden behind animation", body: "Intro screens delay the thing people came for. Show content first." },
      { heading: "Measure on a real phone", body: "Test on mid-range hardware and mobile data, not only on an office laptop." },
    ],
  },
];
