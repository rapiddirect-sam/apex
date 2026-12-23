import { Metadata } from "next";
import { getPageMetaWithDefaults } from "@/lib/pageMeta";
import { getPageContent } from "@/lib/pageContent";
import { CNC_MILLING_HERO_DEFAULT_SRC, CNC_MILLING_HERO_RETIRED_SOURCES } from "@/lib/heroImageDefaults";
import { resolveHeroImageSource } from "@/lib/heroImageSource";
import { DEFAULT_PAGE_META } from "@/types/pageMeta";
import { CMMHero } from "@/components/cnc-milling/CMMHero";
import { CMMServices } from "@/components/cnc-milling/CMMServices";
import { CMMTolerance } from "@/components/cnc-milling/CMMTolerance";
import { CMMFacilities } from "@/components/cnc-milling/CMMFacilities";
import { CMMParts } from "@/components/cnc-milling/CMMParts";
import { CMMMaterials } from "@/components/cnc-milling/CMMMaterials";
import { CMMSurfaceFinishes } from "@/components/cnc-milling/CMMSurfaceFinishes";
import { CMMDesignGuidelines } from "@/components/cnc-milling/CMMDesignGuidelines";
import { CMMQuality } from "@/components/cnc-milling/CMMQuality";
import { CMMProduction } from "@/components/cnc-milling/CMMProduction";
import { CMMProcess } from "@/components/cnc-milling/CMMProcess";
import { CMMFAQ } from "@/components/cnc-milling/CMMFAQ";
import { MillingFinalCTA } from "@/components/cnc-milling/CMMCTA";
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
    <CMMillingPageClient initialContent={content} initialVersion={version}>
      <main className="cnc-milling-page">
        <CMMHero />
        <CMMServices />
        <CMMTolerance />
        <CMMFacilities />
        <CMMParts />
        <CMMMaterials />
        <CMMSurfaceFinishes />
        <CMMDesignGuidelines />
        <CMMQuality />
        <CMMProduction />
        <CMMProcess />
        <CMMFAQ />
        <MillingFinalCTA />
      </main>
    </CMMillingPageClient>
  );
}
