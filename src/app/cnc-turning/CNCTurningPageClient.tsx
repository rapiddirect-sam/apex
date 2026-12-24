"use client";

import type { ReactNode } from "react";
import { Home3Header } from "@/components/home3/layout/Home3Header";
import { Home3Footer } from "@/components/home3/layout/Home3Footer";
import { CMTHero } from "@/components/cnc-turning/CMTHero";
import { CMSProvider } from "@/contexts/CMSContext";
import { CMSPageToolbar } from "@/components/cms/CMSPageToolbar";

interface CNCTurningPageClientProps {
  initialContent: Record<string, unknown> | null;
  initialVersion: number;
  children: ReactNode;
}

export function CNCTurningPageClient({ initialContent, initialVersion, children }: CNCTurningPageClientProps) {
  return (
    <CMSProvider
      pageSlug="/cnc-turning"
      initialContent={initialContent}
      initialVersion={initialVersion}
    >
      <Home3Header />
      <main className="cnc-turning-page">
        <CMTHero />
        {children}
      </main>
      <Home3Footer />
      <CMSPageToolbar />
    </CMSProvider>
  );
}
