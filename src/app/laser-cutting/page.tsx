import { Metadata } from "next";
import { getPageMetaWithDefaults } from "@/lib/pageMeta";
import { getPageContent } from "@/lib/pageContent";
import { LASER_CUTTING_HERO_DEFAULT_SRC, LASER_CUTTING_HERO_PATH } from "@/lib/heroImageDefaults";
import { resolveHeroImageSource } from "@/lib/heroImageSource";
import { RouteStructuredData } from "@/components/seo/RouteStructuredData";
import { DEFAULT_PAGE_META } from "@/types/pageMeta";
import { LaserCuttingPageClient } from "./LaserCuttingPageClient";

const PAGE_PATH = "/laser-cutting";
const PAGE_URL = "https://apexbatch.com/laser-cutting";
const IMAGE_ALT = "Custom Laser Cutting Services";

function getFeatureImage(content: Record<string, unknown> | null) {
  const src = resolveHeroImageSource(content, LASER_CUTTING_HERO_PATH, LASER_CUTTING_HERO_DEFAULT_SRC);
  return new URL(src, PAGE_URL).href;
}

export async function generateMetadata(): Promise<Metadata> {
  const [meta, { content }] = await Promise.all([
    getPageMetaWithDefaults(PAGE_PATH),
    getPageContent(PAGE_PATH),
  ]);
  const defaults = DEFAULT_PAGE_META[PAGE_PATH];
  const title = meta.title.trim() === "Laser Cutting Services - ApexBatch Precision Manufacturing"
    ? defaults.title : meta.title;
  const description = meta.description.trim() === "Professional fiber and CO2 laser cutting services for sheet metal parts. High-precision cutting for aluminum, stainless steel, and carbon steel with tight tolerances and fast turnaround."
    ? defaults.description : meta.description;
  const images = [{ url: getFeatureImage(content), alt: IMAGE_ALT }];

  return {
    title,
    description,
    alternates: { canonical: PAGE_PATH },
    openGraph: { type: "website", url: PAGE_URL, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function LaserCuttingPage() {
  const { content, version } = await getPageContent(PAGE_PATH);

  return (
    <>
      <RouteStructuredData primaryImage={{ pathname: PAGE_PATH, src: getFeatureImage(content), alt: IMAGE_ALT }} />
      <LaserCuttingPageClient initialContent={content} initialVersion={version} />
    </>
  );
}
