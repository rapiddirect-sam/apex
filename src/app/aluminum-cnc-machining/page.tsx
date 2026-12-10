import type { Metadata } from "next";
import { getPageMetaWithDefaults } from "@/lib/pageMeta";
import { getAluminumPageContent } from "./content";
import { AluminumCNCPageClient } from "./AluminumCNCPageClient";
import { ALUMINUM_FEATURE_ALT, ALUMINUM_SOCIAL_IMAGE } from "@/lib/aluminumPageImages";

export async function generateMetadata(): Promise<Metadata> {
  const meta = await getPageMetaWithDefaults("/aluminum-cnc-machining");
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: "/aluminum-cnc-machining" },
    openGraph: {
      type: "website",
      url: "https://apexbatch.com/aluminum-cnc-machining",
      title: meta.title,
      description: meta.description,
      images: [{ url: ALUMINUM_SOCIAL_IMAGE, width: 1920, height: 900, alt: ALUMINUM_FEATURE_ALT }],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [{ url: ALUMINUM_SOCIAL_IMAGE, alt: ALUMINUM_FEATURE_ALT }],
    },
  };
}

export default async function AluminumCNCMachiningPage() {
  const { content, version } = await getAluminumPageContent();
  return <AluminumCNCPageClient initialContent={content} initialVersion={version} />;
}
