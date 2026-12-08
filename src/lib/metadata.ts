import type { Metadata } from "next";
import { site } from "./site";

/** `ownImage`: the route has its own opengraph-image file, so no image is set here. */
export function pageMeta(title: string, description: string, path: string, ownImage = false): Metadata {
  const images = ownImage ? {} : { images: ["/opengraph-image"] };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, type: "website", locale: "en_IN", ...images },
    twitter: { card: "summary_large_image", title, description, ...images },
  };
}
