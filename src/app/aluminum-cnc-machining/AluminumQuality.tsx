"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EditableText } from "@/components/cms";

const INSPECTION_STAGES = [
  ["Incoming Material Inspection", "Aluminum grade, temper, material identification and applicable certificates"],
  ["First Article Inspection (FAI)", "Initial dimensions, critical features and drawing compliance"],
  ["In-Process Quality Control", "Scheduled IPQC, tool wear, fixture verification and process parameters"],
  ["Final Inspection", "Critical dimensions, surface finish, appearance, quantity and agreed acceptance criteria"],
];

const EQUIPMENT = [
  ["ZEISS CMM:", "Precision measurement of applicable dimensions and geometric features."],
  ["2.5D Image Measuring System:", "Optical measurement of profiles, positions and small features."],
  ["Spectrometer:", "Material composition verification where required."],
  ["Surface Roughness Tester:", "Verification of specified machined surface quality."],
  ["Additional Measurement Tools:", "Optical comparators, digital microscopes, height gauges, thread gauges and other dimensional inspection equipment."],
];

const TRACEABILITY = [
  "Approved drawings and engineering revisions",
  "Material batches and specifications",
  "Production history and process records",
  "Inspection results and quality documentation",
  "Applicable surface finishing batches",
  "Packaging and shipment records",
];

export function AluminumQuality() {
  return (
    <section className="bg-black py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <h2 className="service-section-title md:text-center">
          <EditableText path="aluminumQuality.headingPrefix" defaultValue="Quality Control for " />
          <span className="service-title-accent">
            <EditableText path="aluminumQuality.headingHighlight" defaultValue="Aluminum CNC Parts" />
          </span>
        </h2>
        <p className="service-section-copy mt-6 md:mx-auto md:max-w-4xl md:text-center md:max-lg:max-w-[min(85%,48rem)]">
          <EditableText path="aluminumQuality.description" defaultValue="Inspection is planned against approved drawings and agreed acceptance criteria throughout production." multiline />
        </p>

        <div className="mt-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {INSPECTION_STAGES.map(([title, description], index) => (
              <article key={title} className="relative border border-[#D09947]/20 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-7 transition-transform duration-300 hover:-translate-y-1">
                <span aria-hidden="true" className="block text-5xl font-bold leading-none text-[#D09947]/35">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h4 className="mt-4 text-lg font-semibold text-[#D09947]">
                  <EditableText path={`aluminumQuality.stages.${index}.0`} defaultValue={title} />
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-[#C5C1BD]">
                  <EditableText path={`aluminumQuality.stages.${index}.1`} defaultValue={description} multiline />
                </p>
                {index < INSPECTION_STAGES.length - 1 && (
                  <span aria-hidden="true" className="absolute top-1/2 -right-3 z-10 hidden h-0.5 w-6 bg-gradient-to-r from-[#D09947] to-transparent lg:block" />
                )}
              </article>
            ))}
          </div>
        </div>

        <div className="mt-12 grid items-center gap-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:gap-10 lg:gap-12">
          <div className="order-1 w-full max-w-[448px] justify-self-start md:order-2 md:justify-self-end">
            <div className="relative aspect-[3/2] overflow-hidden rounded-xl">
              <Image
                src="/aluminum-cnc-machining/apexbatch-zeiss-cmm-probe-inspecting-a-ring-shaped-machined-part.webp"
                alt="ApexBatch ZEISS CMM probe inspecting a ring-shaped machined part"
                fill
                sizes="(min-width: 1024px) 448px, (min-width: 768px) 50vw, (min-width: 496px) 448px, calc(100vw - 48px)"
                className="object-cover"
              />
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div className="relative aspect-[3/2] min-w-0 overflow-hidden rounded-lg">
                <Image src="/quality/apexbatch-automatic-optical-measuring-instrument-part-inspection.avif" alt="ApexBatch automatic optical measuring instrument inspecting part features" fill sizes="(min-width: 1024px) 218px, (min-width: 768px) 25vw, 50vw" className="object-cover" />
              </div>
              <div className="relative aspect-[3/2] min-w-0 overflow-hidden rounded-lg">
                <Image src="/quality/apexbatch-surface-roughness-tester-machined-surface-finish.avif" alt="ApexBatch surface roughness tester verifying a machined surface finish" fill sizes="(min-width: 1024px) 218px, (min-width: 768px) 25vw, 50vw" className="object-cover" />
              </div>
            </div>
          </div>

          <div className="contents min-w-0 md:order-1 md:block">
            <h3 className="service-subsection-title">
              <EditableText path="aluminumQuality.equipment.heading" defaultValue="Precision Measurement Equipment" />
            </h3>
            <div className="order-2 md:order-none">
              <p className="service-section-copy md:mt-6">
                <EditableText path="aluminumQuality.equipment.intro" defaultValue="Our inspection resources include:" />
              </p>
              <ul className="mt-4 space-y-4 rounded-xl bg-[#171717] p-5 lg:p-6">
                {EQUIPMENT.map(([name, description], index) => (
                  <li key={name} className="service-section-copy flex gap-3">
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EEC569]" />
                    <span>
                      <strong className="font-semibold text-white"><EditableText path={`aluminumQuality.equipment.items.${index}.name`} defaultValue={name} /></strong>{" "}
                      <EditableText path={`aluminumQuality.equipment.items.${index}.description`} defaultValue={description} multiline />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 grid items-center gap-10 border-t border-white/25 pt-10 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12">
          <div className="min-w-0 border border-[#D09947]/25 bg-[#171717] p-6 sm:p-8">
            <p className="service-section-copy">
              <EditableText path="aluminumQuality.documentationSummary" defaultValue="Get the FAI reports, dimensional inspection reports, material certificates and surface treatment records your project needs." multiline />
            </p>
            <Link href="/contact" rel="nofollow" className="cta-primary group mt-6">
              <EditableText path="aluminumQuality.contactCta" defaultValue="Discuss Your Quality Requirements" />
              <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="min-w-0">
          <h3 className="service-subsection-title">
            <EditableText path="aluminumQuality.traceability.heading" defaultValue="Material and Batch Traceability" />
          </h3>
          <p className="service-section-copy mt-6">
            <EditableText path="aluminumQuality.traceability.prefix" defaultValue="For controlled production programs, our digital system supports " />
            <strong className="font-semibold text-white"><EditableText path="aluminumQuality.traceability.emphasis" defaultValue="100% traceability within the agreed quality plan" /></strong>
            <EditableText path="aluminumQuality.traceability.suffix" defaultValue=" across:" />
          </p>
          <ul className="mt-6 grid gap-x-6 gap-y-4 lg:grid-cols-2">
            {TRACEABILITY.map((item, index) => (
              <li key={item} className="service-section-copy flex gap-3">
                <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EEC569]" />
                <span><EditableText path={`aluminumQuality.traceability.items.${index}`} defaultValue={item} /></span>
              </li>
            ))}
          </ul>
        <Link href="/quality" className="body-text-link body-text-link--dark group mt-8 inline-flex items-center gap-2 text-sm">
          <EditableText path="aluminumQuality.cta" defaultValue="Explore Quality Assurance and Inspection Capabilities" />
          <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
