import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site";

/**
 * Per-page metadata. `title` is the bare page name — the root layout's
 * template appends the brand, so don't repeat it here.
 *
 * Every page gets a canonical: without one, `/privacy` and `/privacy?ref=x`
 * look like two pages to a crawler.
 */

// Declaring `openGraph` on a page replaces the root's object rather than
// merging into it, which drops the file-convention image from
// app/opengraph-image.tsx. So every page has to name the image itself.
const OG_IMAGE = "/opengraph-image";
export function pageMetadata({
  title,
  description,
  path,
  index = true,
}: {
  title: string;
  description: string;
  path: string;
  index?: boolean;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: `${title} — ${SITE_NAME}`,
      description,
      url: path,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — ${SITE_NAME}`,
      description,
      images: [OG_IMAGE],
    },
    ...(index ? {} : { robots: { index: false, follow: true } }),
  };
}
