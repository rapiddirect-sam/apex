"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { EditableText, EditableImage } from "@/components/cms";

const PARTS = [
  {
    id: "aerospace",
    title: "Aerospace & UAV",
    description: "Structural brackets, lightweight frames, and contoured components.",
    focus: "Strength-to-weight performance",
    image: "/cnc-milling/cnc-milling-aerospace-part.avif",
  },
  {
    id: "automation",
    title: "Industrial Automation",
    description: "Fixture plates, robotic grippers, positioning blocks, and sensor mounts.",
    focus: "Accurate positioning and alignment",
    image: "/cnc-milling/cnc-milling-automation-part.avif",
  },
  {
    id: "medical",
    title: "Medical Equipment",
    description: "Instrument components, equipment housings, and mounting structures.",
    focus: "Controlled dimensions and documented quality",
    image: "/cnc-milling/cnc-milling-medical-parts.avif",
  },
  {
    id: "automotive",
    title: "Automotive & New Energy",
    description: "Motor housings, structural brackets, and sensor components.",
    focus: "Functional fit and assembly interfaces",
    image: "/cnc-milling/cnc-milling-automotive-parts.avif",
  },
  {
    id: "electronics",
    title: "Electronics & Thermal Management",
    description: "Heat sinks, electronic enclosures, and connector housings.",
    focus: "Heat dissipation and cosmetic requirements",
    image: "/cnc-milling/cnc-milling-electronics-parts.avif",
  },
  {
    id: "fixtures",
    title: "Industrial Fixtures & Precision Plates",
    description: "Machine baseplates, jigs, tooling plates, and inspection fixtures.",
    focus: "Flatness and hole positioning",
    image: "/cnc-milling/cnc-milling-industrial-parts.avif",
  },
];

export function CMMParts() {
  return (
    <section className="relative overflow-hidden bg-black py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="service-section-title mb-10 text-left text-white md:mb-16 md:text-center"
        >
          <EditableText path="parts.industrialHeading" defaultValue="Custom CNC Milled Parts for " />
          <span className="service-title-accent">
            <EditableText path="parts.industrialHeadingHighlight" defaultValue="Industrial Applications" />
          </span>
        </motion.h2>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {PARTS.map((part, index) => {
            const path = `parts.industrialApplications.${part.id}`;

            return (
              <motion.article
                key={part.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group flex flex-col overflow-hidden rounded-[18px] border-2 border-[#D09947]/35 shadow-[0_14px_36px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D09947] hover:shadow-[0_0_50px_rgba(208,153,71,0.7),0_14px_36px_rgba(0,0,0,0.45)]"
                style={{ background: "radial-gradient(60% 50% at 50% 0%, rgba(249,235,188,0.08), rgba(0,0,0,0) 65%), #0D0D0D" }}
              >
                <div className="relative h-[190px] overflow-hidden">
                  <EditableImage
                    path={`${path}.image`}
                    defaultSrc={part.image}
                    alt={`CNC milled parts for ${part.title}`}
                    fill
                    sizes="(min-width: 1200px) 362px, (min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent to-black/60" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="section-card-title mb-2.5">
                    <EditableText path={`${path}.title`} defaultValue={part.title} />
                  </h3>
                  <p className="section-card-copy mb-4">
                    <EditableText path={`${path}.description`} defaultValue={part.description} multiline />
                  </p>
                  <p className="section-card-copy mt-auto">
                    <strong className="text-sm font-bold text-[#EEC569]">Manufacturing Focus:</strong>{" "}
                    <EditableText path={`${path}.focus`} defaultValue={part.focus} />
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-8 flex justify-center">
          <Link href="https://app.apexbatch.com/" className="cta-primary group">
            <EditableText path="parts.industrialQuoteCta" defaultValue="Upload Your Part Drawings" />
            <ArrowRight aria-hidden="true" className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
