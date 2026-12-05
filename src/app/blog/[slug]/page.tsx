import { notFound } from "next/navigation";
import { posts } from "@/content/posts";
import { CtaBand } from "@/components/sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container, PageHeader } from "@/components/ui";
import { pageMeta } from "@/lib/metadata";
import { breadcrumbSchema, postSchema } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  return p ? pageMeta(p.title, p.description, `/blog/${slug}`) : {};
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <>
      <JsonLd data={postSchema(p.title, p.description, `/blog/${slug}`, p.date)} />
      <JsonLd data={breadcrumbSchema([{ name: "Blog", path: "/blog" }, { name: p.title, path: `/blog/${slug}` }])} />
      <PageHeader eyebrow="Blog" title={p.title} intro={p.description} />
      <Container><article className="max-w-3xl space-y-10 py-16">{p.sections.map((s) => <section key={s.heading}><h2 className="font-display text-3xl font-bold">{s.heading}</h2><p className="mt-3 text-lg leading-relaxed text-soft">{s.body}</p></section>)}</article></Container>
      <CtaBand />
    </>
  );
}
