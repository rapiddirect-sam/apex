import type { Metadata } from "next";
import { CaseStudiesArchive } from "@/components/case-studies/CaseStudiesArchive";
import { CaseStudiesCTA } from "@/components/case-studies/CaseStudiesCTA";
import { CaseStudiesHero } from "@/components/case-studies/CaseStudiesHero";
import { Home3Footer } from "@/components/home3/layout/Home3Footer";
import { Home3Header } from "@/components/home3/layout/Home3Header";

export const metadata: Metadata = {
  title: "Precision Manufacturing Case Studies | ApexBatch",
  description:
    "Explore ApexBatch case studies in CNC machining, sheet metal fabrication, injection molding, and more. See how we address real design, quality, and production challenges.",
  alternates: {
    canonical: "/case-studies",
  },
};

export default function CaseStudiesPage() {
  return (
    <>
      <Home3Header />
      <main>
        <CaseStudiesHero />
        <CaseStudiesArchive />
        <CaseStudiesCTA />
      </main>
      <Home3Footer />
    </>
  );
}
