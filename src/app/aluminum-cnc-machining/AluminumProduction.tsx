"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EditableText } from "@/components/cms";

const PRODUCTION_OPTIONS = [
  "CNC aluminum prototypes and design validation",
  "Pilot production",
  "Low-volume CNC machining",
  "Medium-volume manufacturing",
  "Repeat orders and ongoing production",
];

export function AluminumProduction() {
  return (
    <section className="bg-[#34312F] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <h2 className="service-section-title md:text-center">
          <EditableText path="aluminumProduction.headingPrefix" defaultValue="Aluminum CNC " />
          <span className="service-title-accent">
            <EditableText path="aluminumProduction.headingHighlight" defaultValue="Production Options" />
          </span>
        </h2>
        <p className="service-section-copy mt-6 md:mx-auto md:max-w-4xl md:text-center md:max-lg:max-w-[min(85%,48rem)]">
          <EditableText path="aluminumProduction.description" defaultValue="Our OEM aluminum parts production options cover initial builds as well as ongoing manufacturing programmes." multiline />
        </p>

        <div className="mt-12">
          <h3 className="service-subsection-title">
            <EditableText path="aluminumProduction.quantities.heading" defaultValue="Aluminum CNC Machining: From Prototypes to Repeat Production" />
          </h3>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {PRODUCTION_OPTIONS.map((option, index) => (
              <li key={option} className="flex items-center rounded-lg bg-[#1A1918] px-5 py-4 text-left text-sm font-medium leading-relaxed text-white">
                <EditableText path={`aluminumProduction.quantities.items.${index}`} defaultValue={option} />
              </li>
            ))}
          </ul>
          <p className="section-note mt-6">
            <EditableText path="aluminumProduction.quantities.note" defaultValue="There is no fixed minimum order quantity across all projects. Quotation is based on part geometry, material, setup requirements, finishing, inspection and production needs." multiline />
            {" "}<EditableText path="aluminumProduction.quantities.leadTimeIntro" defaultValue="Most aluminum CNC machining jobs can be completed in" />{" "}
            <strong>1–5 business days</strong>.
          </p>
        </div>

        <div className="mt-12 grid items-center gap-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-10 lg:gap-12">
          <div className="relative order-1 aspect-[4/3] w-full max-w-[400px] justify-self-start overflow-hidden rounded-xl md:order-none">
            <Image
              src="/case-studies/cnc-machined-metal-motorcycle-assembly-component-emi.webp"
              alt="CNC-machined metal motorcycle assembly component for Electric MotoStudent ISAT"
              fill
              sizes="(min-width: 1100px) 400px, (min-width: 768px) 40vw, (min-width: 448px) 400px, calc(100vw - 48px)"
              className="object-cover"
            />
          </div>
          <div className="contents min-w-0 md:block">
            <h3 className="service-subsection-title">
              <EditableText path="aluminumProduction.caseStudy.heading" defaultValue="5083 Aluminum CNC Machining: EMI Client Story" />
            </h3>
            <div className="order-2 md:order-none">
              <p className="service-section-copy md:mt-6">
                <EditableText path="aluminumProduction.caseStudy.introPrefix" defaultValue="For Electric MotoStudent ISAT (EMI), ApexBatch machined " />
                <strong className="font-semibold text-white"><EditableText path="aluminumProduction.caseStudy.partNumbers" defaultValue="35 distinct part numbers" /></strong>
                <EditableText path="aluminumProduction.caseStudy.introSuffix" defaultValue=" in 5083 aluminum, C45 and 42CrMo4 steel, dispatching the complete order within " />
                <strong className="font-semibold text-white"><EditableText path="aluminumProduction.caseStudy.deliveryTime" defaultValue="12 working days" /></strong>
                <EditableText path="aluminumProduction.caseStudy.deliverySuffix" defaultValue=". Critical dimensions were inspected, and all parts were labeled by part number." />
              </p>
              <Link href="/case-studies/cnc-machining-for-electric-motostudent-isat" className="body-text-link body-text-link--dark group mt-6 inline-flex items-center gap-2 text-sm">
                <EditableText path="aluminumProduction.caseStudy.cta" defaultValue="Read the Full EMI Case Study" />
                <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
