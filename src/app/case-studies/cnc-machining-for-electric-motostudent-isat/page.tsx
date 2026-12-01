import type { Metadata } from "next";
import { CaseStudyDetailHero } from "@/components/case-studies/CaseStudyDetailHero";
import { EMIChallenge } from "@/components/case-studies/EMIChallenge";
import { EMIProjectBrief } from "@/components/case-studies/EMIProjectBrief";
import { EMIProductionApproach } from "@/components/case-studies/EMIProductionApproach";
import { EMIResult } from "@/components/case-studies/EMIResult";
import { EMIFinalCTA } from "@/components/case-studies/EMIFinalCTA";
import { EMITestimonial } from "@/components/case-studies/EMITestimonial";
import { Home3Footer } from "@/components/home3/layout/Home3Footer";
import { Home3Header } from "@/components/home3/layout/Home3Header";

export const metadata: Metadata = {
  title: "CNC Machining for Electric MotoStudent ISAT | ApexBatch Case Study",
  description:
    "See how ApexBatch machined 35 part numbers across three materials and dispatched a clearly labeled CNC order within 12 working days for Electric MotoStudent ISAT.",
  alternates: {
    canonical: "/case-studies/cnc-machining-for-electric-motostudent-isat",
  },
  openGraph: {
    type: "article",
    title: "CNC Machining for Electric MotoStudent ISAT | ApexBatch Case Study",
    description:
      "See how ApexBatch machined 35 part numbers across three materials and dispatched a clearly labeled CNC order within 12 working days for Electric MotoStudent ISAT.",
    url: "/case-studies/cnc-machining-for-electric-motostudent-isat",
    images: [
      {
        url: "/case-studies/cnc-machined-metal-motorcycle-assembly-component-emi.webp",
        alt: "CNC-machined metal motorcycle assembly component for Electric MotoStudent ISAT",
      },
    ],
  },
};

export default function ElectricMotoStudentCaseStudyPage() {
  return (
    <>
      <Home3Header />
      <main>
        <CaseStudyDetailHero
          titlePrefix="High-Mix, Low-Volume"
          titleHighlight="CNC Machining"
          titleSuffix="for Electric MotoStudent ISAT"
          publishedLabel="November 30, 2026"
          readTime="3 min read"
          imageSrc="/case-studies/cnc-machined-metal-motorcycle-assembly-component-emi.webp"
          imageAlt="CNC-machined metal motorcycle assembly component for Electric MotoStudent ISAT"
          logoSrc="/case-studies/electric-motostudent-isat-emi-logo.svg"
          logoAlt="Electric MotoStudent ISAT logo"
        />
        <EMIProjectBrief />
        <EMIChallenge />
        <EMIProductionApproach />
        <EMITestimonial />
        <EMIResult />
        <EMIFinalCTA />
      </main>
      <Home3Footer />
    </>
  );
}
