import Link from "next/link";
import { posts } from "@/content/posts";
import { CtaBand } from "@/components/sections";
import { Container, PageHeader } from "@/components/ui";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta("Blog: Practical Website Advice", "Short, useful notes on planning, building and improving business websites.", "/blog");

export default function Blog() {
  return (
    <>
      <PageHeader eyebrow="Blog" title="Practical notes for business owners." intro="Short reads on planning and improving a website." />
      <Container><ul className="my-16 border-t border-rule">{posts.map((p) => <li key={p.slug} className="border-b border-rule"><Link href={`/blog/${p.slug}`} className="group block py-8"><h2 className="font-display text-3xl font-bold group-hover:text-accent">{p.title}</h2><p className="mt-2 text-soft">{p.description}</p></Link></li>)}</ul></Container>
      <CtaBand />
    </>
  );
}
