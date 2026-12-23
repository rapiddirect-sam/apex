import { Metadata } from "next";
import { getPageMetaWithDefaults } from "@/lib/pageMeta";
import { getPageContent } from "@/lib/pageContent";
import { CNC_MILLING_HERO_DEFAULT_SRC, CNC_MILLING_HERO_RETIRED_SOURCES } from "@/lib/heroImageDefaults";
import { resolveHeroImageSource } from "@/lib/heroImageSource";
import { DEFAULT_PAGE_META } from "@/types/pageMeta";
import { CMMillingPageClient } from "./CMMillingPageClient";

const LEGACY_TITLES = [
  "Custom CNC Milling Services & Milled Parts | ApexBatch",
  "CNC Milling Services - ApexBatch Precision Manufacturing",
];
const LEGACY_DESCRIPTIONS = [
  "Get custom CNC milling services for metal and plastic parts. We support 3-axis, 4-axis and 5-axis milling, tight tolerances, DFM review and fast CNC milling quotes.",
  "Professional CNC milling services for precision metal and plastic parts. 3-axis and 5-axis milling with tight tolerances for aerospace, automotive, medical, and more.",
];

export async function generateMetadata(): Promise<Metadata> {
  const [meta, { content }] = await Promise.all([
    getPageMetaWithDefaults("/cnc-milling"),
    getPageContent("/cnc-milling"),
  ]);
  const defaults = DEFAULT_PAGE_META["/cnc-milling"];
  const title = LEGACY_TITLES.includes(meta.title.trim()) ? defaults.title : meta.title;
  const description = LEGACY_DESCRIPTIONS.includes(meta.description.trim()) ? defaults.description : meta.description;
  const featureImage = resolveHeroImageSource(
    content,
    "hero.image",
    CNC_MILLING_HERO_DEFAULT_SRC,
    CNC_MILLING_HERO_RETIRED_SOURCES
  );
  const images = [{ url: new URL(featureImage, "https://apexbatch.com"), alt: "Custom CNC Milling Services" }];

  return {
    title,
    description,
    alternates: {
      canonical: "/cnc-milling",
    },
    openGraph: {
      type: "website",
      url: "https://apexbatch.com/cnc-milling",
      title,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
  };
}

export default async function CNCMillingPage() {
  const { content, version } = await getPageContent("/cnc-milling");

  return (
    <CMMillingPageClient
      initialContent={content}
      initialVersion={version}
    />
  );
}
