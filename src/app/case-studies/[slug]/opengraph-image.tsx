import { caseStudies, studyBySlug } from "@/content/case-studies";
import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Case study by Virat Sathavara";
export const generateStaticParams = () => caseStudies.map(({ slug }) => ({ slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return ogImage("Case study", studyBySlug(slug)!.h1);
}
