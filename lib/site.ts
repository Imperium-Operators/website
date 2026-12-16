import type { Metadata } from "next";

export const navigation = [
  { href: "/systems/", label: "Product" },
  { href: "/approach/", label: "Approach" },
  { href: "/research/", label: "Research" },
  { href: "/about/", label: "About" },
];

export const descriptor = "Independent research and engineering";
export const accessPolicy = "Private engagements begin with a personal introduction.";
export const siteOrigin = process.env.SITE_URL ? new URL(process.env.SITE_URL).origin : undefined;

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const socialTitle = path === "/" ? title : title + " | Imperium";
  const canonical = siteOrigin ? new URL(path, siteOrigin).href : undefined;
  const image = siteOrigin ? new URL("/social-preview.png", siteOrigin).href : undefined;

  return {
    title,
    description,
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      title: socialTitle,
      description,
      type: "website",
      siteName: "Imperium",
      url: canonical,
      images: image ? [{ url: image, width: 1200, height: 630, alt: "Imperium. Intelligence for complex work." }] : undefined,
    },
    twitter: { card: image ? "summary_large_image" : "summary", title: socialTitle, description, images: image ? [image] : undefined },
  };
}
