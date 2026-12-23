"use client";

import { motion } from "framer-motion";
import { Home3Header } from "@/components/home3/layout/Home3Header";
import { Home3Footer } from "@/components/home3/layout/Home3Footer";
import { CNCHero } from "@/components/cnc/CNCHero";
import { CMSProvider } from "@/contexts/CMSContext";
import { CMSPageToolbar } from "@/components/cms/CMSPageToolbar";
import { AluminumApplications } from "./AluminumApplications";
import { AluminumCapabilities } from "./AluminumCapabilities";
import { AluminumGrades } from "./AluminumGrades";
import { AluminumFinishes } from "./AluminumFinishes";
import { AluminumDesignCost } from "./AluminumDesignCost";
import { AluminumQuality } from "./AluminumQuality";
import { AluminumProduction } from "./AluminumProduction";
import { AluminumRFQ } from "./AluminumRFQ";
import { AluminumFAQ } from "./AluminumFAQ";
import { CMMCTA } from "@/components/cnc-milling/CMMCTA";

interface AluminumCNCPageClientProps {
  initialContent: Record<string, unknown>;
  initialVersion: number;
}

export function AluminumCNCPageClient({ initialContent, initialVersion }: AluminumCNCPageClientProps) {
  return (
    <CMSProvider
      pageSlug="/aluminum-cnc-machining"
      initialContent={initialContent}
      initialVersion={initialVersion}
    >
      <Home3Header />
      <main>
        <CNCHero />
        <AluminumCapabilities />
        <AluminumApplications />
        <AluminumGrades />
        <AluminumFinishes />
        <AluminumDesignCost />
        <AluminumQuality />
        <AluminumProduction />
        <AluminumRFQ />
        <AluminumFAQ />
        <CMMCTA
          animation={motion.div}
          contentDefaults={{
            heading: "Ready to Start Your Aluminum CNC Project?",
            description: "Have an aluminum part to manufacture? Send us your drawings for an engineering review and quote.",
            primaryCta: "Request a Production Quote",
            secondaryCta: "Contact Our Team",
          }}
        />
      </main>
      <Home3Footer />
      <CMSPageToolbar />
    </CMSProvider>
  );
}
