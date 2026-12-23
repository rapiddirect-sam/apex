"use client";

import dynamic from "next/dynamic";
import { Home3Header } from "@/components/home3/layout/Home3Header";
import { Home3Footer } from "@/components/home3/layout/Home3Footer";
import { CMMHero } from "@/components/cnc-milling/CMMHero";
import { CMMMaterials } from "@/components/cnc-milling/CMMMaterials";
import { CMSProvider } from "@/contexts/CMSContext";
import { CMSPageToolbar } from "@/components/cms/CMSPageToolbar";

const CMMServices = dynamic(() =>
  import("@/components/cnc-milling/CMMServices").then((m) => ({ default: m.CMMServices }))
);
const CMMProduction = dynamic(() =>
  import("@/components/cnc-milling/CMMProduction").then((m) => ({ default: m.CMMProduction }))
);
const CMMParts = dynamic(() =>
  import("@/components/cnc-milling/CMMParts").then((m) => ({ default: m.CMMParts }))
);
const CMMTolerance = dynamic(() =>
  import("@/components/cnc-milling/CMMTolerance").then((m) => ({ default: m.CMMTolerance }))
);
const CMMQuality = dynamic(() =>
  import("@/components/cnc-milling/CMMQuality").then((m) => ({ default: m.CMMQuality }))
);
const CMMFacilities = dynamic(() =>
  import("@/components/cnc-milling/CMMFacilities").then((m) => ({ default: m.CMMFacilities }))
);
const CMMProcess = dynamic(() =>
  import("@/components/cnc-milling/CMMProcess").then((m) => ({ default: m.CMMProcess }))
);
const CMMFAQ = dynamic(() =>
  import("@/components/cnc-milling/CMMFAQ").then((m) => ({ default: m.CMMFAQ }))
);
const CMMSurfaceFinishes = dynamic(() =>
  import("@/components/cnc-milling/CMMSurfaceFinishes").then((m) => ({ default: m.CMMSurfaceFinishes }))
);
const CMMDesignGuidelines = dynamic(() =>
  import("@/components/cnc-milling/CMMDesignGuidelines").then((m) => ({ default: m.CMMDesignGuidelines }))
);
const MillingFinalCTA = dynamic(() =>
  import("@/components/cnc-milling/CMMCTA").then((m) => ({ default: m.MillingFinalCTA }))
);

interface CMMillingPageClientProps {
  initialContent: Record<string, unknown> | null;
  initialVersion: number;
}

export function CMMillingPageClient({ initialContent, initialVersion }: CMMillingPageClientProps) {
  return (
    <CMSProvider
      pageSlug="/cnc-milling"
      initialContent={initialContent}
      initialVersion={initialVersion}
    >
      <Home3Header />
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
      <Home3Footer />
      <CMSPageToolbar />
    </CMSProvider>
  );
}
