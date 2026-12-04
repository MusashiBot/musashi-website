import type { Metadata } from "next";

export const SITE_URL = "https://musashi.bot";
export const SITE_NAME = "Musashi";
export const SOCIAL_IMAGE = {
  url: `${SITE_URL}/publication-preview.png`,
  width: 1200,
  height: 630,
  alt: "Musashi — The daily briefing for prediction-market builders",
};
export const SITE_DESCRIPTION =
  "The daily briefing for prediction-market builders. Sourced research, investors, people, and ideas worth building.";

export function createPageMetadata({
  title,
  description,
  path,
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
  ogTitle?: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} · Musashi`,
      description,
      url: `${SITE_URL}${path}`,
      images: [SOCIAL_IMAGE],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      images: [SOCIAL_IMAGE.url],
      title: `${title} · Musashi`,
      description,
    },
    robots: noIndex ? { index: false, follow: true } : undefined,
  };
}
