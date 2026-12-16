import type { MetadataRoute } from "next";
import { researchHref, research } from "../content/research";
import { navigation, siteOrigin } from "../lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return [];

  const paths = ["/", ...navigation.map(({ href }) => href), ...research.map(researchHref)];
  return paths.map((path) => ({ url: new URL(path, siteOrigin).href }));
}
