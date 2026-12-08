import { services } from "@/content/services";
import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Service by Virat Sathavara";
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return ogImage("Service", services.find((s) => s.slug === slug)!.seoTitle.split(" | ")[0]);
}
