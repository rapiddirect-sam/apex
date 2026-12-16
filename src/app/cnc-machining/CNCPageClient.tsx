"use client";

import dynamic from "next/dynamic";
import { Home3Header } from "@/components/home3/layout/Home3Header";
import { Home3Footer } from "@/components/home3/layout/Home3Footer";
import { CNCHero } from "@/components/cnc/CNCHero";
import { CMSProvider } from "@/contexts/CMSContext";
import { CMSPageToolbar } from "@/components/cms/CMSPageToolbar";

const CNCServices = dynamic(() =>
  import("@/components/cnc/CNCServices").then((m) => ({ default: m.CNCServices }))
);
const CNCParts = dynamic(() =>
  import("@/components/cnc/CNCParts").then((m) => ({ default: m.CNCParts }))
);
const CNCTolerance = dynamic(() =>
  import("@/components/cnc/CNCTolerance").then((m) => ({ default: m.CNCTolerance }))
);
const CNCSupplier = dynamic(() =>
  import("@/components/cnc/CNCSupplier").then((m) => ({ default: m.CNCSupplier }))
);
const CNCWhyChoose = dynamic(() =>
  import("@/components/cnc/CNCWhyChoose").then((m) => ({ default: m.CNCWhyChoose }))
);
const CNCProcess = dynamic(() =>
  import("@/components/cnc/CNCProcess").then((m) => ({ default: m.CNCProcess }))
);
const CNCMaterials = dynamic(() =>
  import("@/components/cnc/CNCMaterials").then((m) => ({ default: m.CNCMaterials }))
);
const CNCSurfaceFinishes = dynamic(() =>
  import("@/components/cnc/CNCSurfaceFinishes").then((m) => ({ default: m.CNCSurfaceFinishes }))
);
const CNCCTA = dynamic(() =>
  import("@/components/cnc/CNCCTA").then((m) => ({ default: m.CNCCTA }))
);
const CNCFAQ = dynamic(() =>
  import("@/components/cnc/CNCFAQ").then((m) => ({ default: m.CNCFAQ }))
);

interface CNCPageClientProps {
  initialContent: Record<string, unknown> | null;
  initialVersion: number;
}

export function CNCPageClient({ initialContent, initialVersion }: CNCPageClientProps) {
  return (
    <CMSProvider
      pageSlug="/cnc-machining"
      initialContent={initialContent}
      initialVersion={initialVersion}
    >
      <Home3Header />
      <main className="cnc-machining-page">
        <CNCHero />
        <CNCServices />
        <CNCParts />
        <CNCTolerance />
        <CNCSupplier />
        <CNCMaterials />
        <CNCSurfaceFinishes />
        <CNCWhyChoose />
        <CNCProcess />
        <CNCFAQ />
        <CNCCTA />
      </main>
      <Home3Footer />
      <CMSPageToolbar />
    </CMSProvider>
  );
}
