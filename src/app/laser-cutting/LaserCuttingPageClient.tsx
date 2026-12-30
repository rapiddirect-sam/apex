"use client";

import dynamic from "next/dynamic";
import { Home3Header } from "@/components/home3/layout/Home3Header";
import { Home3Footer } from "@/components/home3/layout/Home3Footer";
import { LCHero } from "@/components/laser-cutting/LCHero";
import { LCCapabilities } from "@/components/laser-cutting/LCCapabilities";
import { LCFinishing } from "@/components/laser-cutting/LCFinishing";
import { LCQuality } from "@/components/laser-cutting/LCQuality";
import { LCQuote } from "@/components/laser-cutting/LCQuote";
import { LCFAQ } from "@/components/laser-cutting/LCFAQ";
import { CMSProvider } from "@/contexts/CMSContext";
import { CMSPageToolbar } from "@/components/cms/CMSPageToolbar";

const LCMaterials = dynamic(() =>
  import("@/components/laser-cutting/LCMaterials").then((m) => ({ default: m.LCMaterials }))
);
const LCParts = dynamic(() =>
  import("@/components/laser-cutting/LCParts").then((m) => ({ default: m.LCParts }))
);
const LCCTA = dynamic(() =>
  import("@/components/laser-cutting/LCCTA").then((m) => ({ default: m.LCCTA }))
);

interface LaserCuttingPageClientProps {
  initialContent: Record<string, unknown> | null;
  initialVersion: number;
}

export function LaserCuttingPageClient({ initialContent, initialVersion }: LaserCuttingPageClientProps) {
  return (
    <CMSProvider
      pageSlug="/laser-cutting"
      initialContent={initialContent}
      initialVersion={initialVersion}
    >
      <Home3Header />
      <main className="laser-cutting-page">
        <LCHero />
        <LCCapabilities />
        <LCParts />
        <LCMaterials />
        <LCFinishing />
        <LCQuality />
        <LCQuote />
        <LCFAQ />
        <LCCTA />
      </main>
      <Home3Footer />
      <CMSPageToolbar />
    </CMSProvider>
  );
}
