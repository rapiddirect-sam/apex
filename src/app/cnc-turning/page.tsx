import { Metadata } from "next";
import { getPageMetaWithDefaults } from "@/lib/pageMeta";
import { getPageContent } from "@/lib/pageContent";
import { CNC_TURNING_HERO_DEFAULT_SRC, CNC_TURNING_HERO_RETIRED_SOURCES } from "@/lib/heroImageDefaults";
import { resolveHeroImageSource } from "@/lib/heroImageSource";
import { RouteStructuredData } from "@/components/seo/RouteStructuredData";
import { CMTServices } from "@/components/cnc-turning/CMTServices";
import { CMTTolerance } from "@/components/cnc-turning/CMTTolerance";
import { CMTFacilities } from "@/components/cnc-turning/CMTFacilities";
import { CMTParts } from "@/components/cnc-turning/CMTParts";
import { CMTMaterials } from "@/components/cnc-turning/CMTMaterials";
import { CMTSurfaceFinishes } from "@/components/cnc-turning/CMTSurfaceFinishes";
import { CMTDesignGuidelines } from "@/components/cnc-turning/CMTDesignGuidelines";
import { CMTQualityControl } from "@/components/cnc-turning/CMTQualityControl";
import { CMTSolutions } from "@/components/cnc-turning/CMTSolutions";
import { CMTProcess } from "@/components/cnc-turning/CMTProcess";
import { CMTFAQ } from "@/components/cnc-turning/CMTFAQ";
import { CMTCTA } from "@/components/cnc-turning/CMTCTA";
import { DEFAULT_PAGE_META } from "@/types/pageMeta";
import { CNCTurningPageClient } from "./CNCTurningPageClient";

const TURNING_PATH = "/cnc-turning";
const TURNING_URL = "https://apexbatch.com/cnc-turning";
const HERO_IMAGE_ALT = "Custom CNC Turning Services";
const LEGACY_TITLES = [
  "CNC Turning Services for Precision Turned Parts | ApexBatch",
  "CNC Turning Services - ApexBatch Precision Manufacturing",
];
const LEGACY_DESCRIPTIONS = [
  "Get custom CNC turning services for precision shafts, bushings, sleeves and threaded parts. 100+ materials, tight tolerances and free DFM review.",
  "Professional CNC turning and lathe services for cylindrical precision parts. 2-axis, live-tool, and Swiss-type turning with tight tolerances for aerospace, automotive, medical, and more.",
];

function getTurningHeroImage(content: Record<string, unknown> | null) {
  const source = resolveHeroImageSource(content, "hero.image", CNC_TURNING_HERO_DEFAULT_SRC, CNC_TURNING_HERO_RETIRED_SOURCES);
  return new URL(source, TURNING_URL).href;
}

export async function generateMetadata(): Promise<Metadata> {
  const [meta, { content }] = await Promise.all([
    getPageMetaWithDefaults(TURNING_PATH),
    getPageContent(TURNING_PATH),
  ]);
  const defaults = DEFAULT_PAGE_META[TURNING_PATH];
  const title = LEGACY_TITLES.includes(meta.title.trim()) ? defaults.title : meta.title;
  const description = LEGACY_DESCRIPTIONS.includes(meta.description.trim()) ? defaults.description : meta.description;
  const images = [{ url: getTurningHeroImage(content), alt: HERO_IMAGE_ALT }];

  return {
    title,
    description,
    alternates: {
      canonical: TURNING_PATH,
    },
    openGraph: {
      type: "website",
      url: TURNING_URL,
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

export default async function CNCTurningPage() {
  const { content, version } = await getPageContent(TURNING_PATH);

  return (
    <>
      <RouteStructuredData primaryImage={{ pathname: TURNING_PATH, src: getTurningHeroImage(content), alt: HERO_IMAGE_ALT }} />
      <CNCTurningPageClient initialContent={content} initialVersion={version}>
        <CMTServices />
        <CMTTolerance />
        <CMTFacilities />
        <CMTParts />
        <CMTMaterials />
        <CMTSurfaceFinishes />
        <CMTDesignGuidelines />
        <CMTQualityControl />
        <CMTSolutions />
        <CMTProcess />
        <CMTFAQ />
        <CMTCTA />
      </CNCTurningPageClient>
    </>
  );
}
