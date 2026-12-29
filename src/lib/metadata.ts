import type { Metadata } from "next";

import { profile } from "@/src/data/profile";

export const siteName = `${profile.name} — Portfolio`;

interface PageMetadataInput {
  /** Full, unique page title. */
  title: string;
  description: string;
}

/**
 * Per-page metadata with matching Open Graph and Twitter fields.
 * No canonical URL or metadataBase is set because no production domain is
 * configured in this repository; add both here once one exists.
 */
export function pageMetadata({ title, description }: PageMetadataInput): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      siteName,
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}
