"use client";

import type { ReactNode } from "react";
import { Home3Header } from "@/components/home3/layout/Home3Header";
import { Home3Footer } from "@/components/home3/layout/Home3Footer";
import { CMSProvider } from "@/contexts/CMSContext";
import { CMSPageToolbar } from "@/components/cms/CMSPageToolbar";

interface CMMillingPageClientProps {
  initialContent: Record<string, unknown> | null;
  initialVersion: number;
  children: ReactNode;
}

export function CMMillingPageClient({ initialContent, initialVersion, children }: CMMillingPageClientProps) {
  return (
    <CMSProvider
      pageSlug="/cnc-milling"
      initialContent={initialContent}
      initialVersion={initialVersion}
    >
      <Home3Header prefetchLinks={false} />
      {children}
      <Home3Footer />
      <CMSPageToolbar />
    </CMSProvider>
  );
}
