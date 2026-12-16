"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EditableText, EditableImage } from "@/components/cms";

const DEFAULTS = {
  heading: "CNC Machining ",
  headingHighlight: "Materials",
  subheading: "ApexBatch provides custom CNC machining service for a broad selection of metals, alloys, and engineering plastics. Our CNC plastic machining services cover engineering, general-purpose, and high-performance plastics for components requiring specific mechanical, thermal, electrical, and wear properties.",
  specialtyDescription: "Specialty materials such as nickel alloys (Inconel, Hastelloy, and Incoloy), zinc alloys, tungsten alloys, and other specified grades can also be evaluated for suitable projects.",
  materials: [
    {
      id: "aluminum", name: "Aluminum", title: "Aluminum CNC Machining",
      types: ["6061-T6", "7075-T6", "2024", "5052", "6063", "5083"],
      description: "Lightweight, corrosion-resistant, and excellent machinability. Ideal for aerospace, automotive, and consumer electronics applications.",
      properties: ["Low density and good strength-to-weight ratio", "Good machinability and thermal conductivity", "Suitable for anodizing and other surface treatments"],
      image: "/images/materials/cnc-metals/Aluminum%20Alloy%201.webp",
      imageAlt: "Aluminum alloy stock for CNC machining",
    },
    {
      id: "stainless-steel", name: "Stainless Steel", title: "Stainless Steel CNC Machining",
      types: ["303", "304", "316", "316L", "420", "2205", "17-4PH"],
      description: "Our stainless steel CNC machining services cover grades such as 303, 304, 316, 316L, 420, and 17-4PH for precision mechanical and industrial components.",
      properties: ["Corrosion resistance varies by grade", "Good mechanical strength and durability", "Suitable for passivation and other protective treatments"],
      image: "/images/materials/cnc-metals/Stainless%20Steel%20Series%201.webp",
      imageAlt: "Stainless steel stock for CNC machining",
    },
    {
      id: "steel-and-tool-steel", name: "Steel and Tool Steel", title: "Steel and Alloy CNC Machining",
      types: ["Q235", "45#", "40Cr", "S45C", "4140", "4340", "D2", "H13"],
      description: "High strength and durability for demanding structural applications. Can be heat treated for enhanced properties.",
      properties: ["High strength and rigidity", "Heat treatment options for selected grades", "Wear resistance for tooling and mechanical components"],
      image: "/images/materials/cnc-metals/Steel%201.webp",
      imageAlt: "Steel stock for CNC machining",
    },
    {
      id: "copper-and-brass", name: "Copper and Brass", title: "Brass and Copper CNC Machining",
      types: ["C11000 Copper", "H62 Brass", "C36000", "C3604", "C2600"],
      description: "Brass CNC machining is particularly suitable for precision connectors, fittings, and components requiring good machinability and electrical conductivity.",
      properties: ["High electrical and thermal conductivity", "Good machinability, particularly with brass", "Suitable for connectors, fittings, and electrical components"],
      image: "/images/materials/cnc-metals/Copper%20Alloys%201.webp",
      imageAlt: "Copper alloy stock for CNC machining",
    },
    {
      id: "titanium-and-magnesium", name: "Titanium and Magnesium", title: "Titanium CNC Machining",
      types: ["TA1", "TA2", "TC4", "AZ31B", "AZ91D", "ZE62"],
      description: "Titanium is suited to components requiring a high strength-to-weight ratio, while magnesium is a lightweight option for applications where minimizing component weight is a priority.",
      properties: ["High strength-to-weight ratio in titanium alloys", "Low density in magnesium alloys", "Suitable for lightweight structural components and specialized applications"],
      image: "/images/materials/cnc-metals/Titanium%20Alloy%201.webp",
      imageAlt: "Titanium alloy stock for CNC machining",
    },
    {
      id: "engineering-plastics", name: "Engineering Plastics", title: "Engineering Plastics",
      types: ["POM-H", "POM-C", "PA6", "PA66", "PC", "PC+GF30", "PBT", "PET", "FR-4", "G10"],
      description: "Our engineering plastics are for machined components requiring dimensional performance, wear resistance, or electrical insulation.",
      properties: ["Lower weight than metal alternatives", "Electrical insulation in suitable grades", "Wear resistance and dimensional performance vary by material"],
      image: "/images/materials/cnc-plastics/POM%20%28Polyoxymethylene%29%201.webp",
      imageAlt: "POM engineering plastic stock for CNC machining",
    },
    {
      id: "general-plastics", name: "General Plastics", title: "CNC Plastic Machining Services",
      types: ["ABS", "ABS+PC", "Flame-Retardant ABS", "HDPE", "LDPE", "UHMWPE", "PMMA", "PP", "PVC"],
      description: "Our CNC plastic machining services are for lightweight components with varying requirements for chemical resistance, impact performance, and transparency.",
      properties: ["Good machinability for general-purpose components", "Chemical resistance in selected grades", "Transparent and impact-resistant options available"],
      image: "/images/materials/cnc-plastics/ABS%20Series%20Plastics%201.webp",
      imageAlt: "ABS plastic stock for CNC machining",
    },
    {
      id: "high-performance-plastics", name: "High-Performance Plastics", title: "High-Performance Plastics",
      types: ["PEEK", "PEEK+CF", "PEEK+GF", "PEI (ULTEM 1000)", "PPS", "PPS+GF30", "PTFE", "PVDF", "PCTFE"],
      reviewedGrades: ["PAI", "PPSU", "PPA"],
      description: "PEEK CNC machining supports components requiring high-temperature performance, chemical resistance, and dimensional stability.",
      properties: ["High-temperature performance in suitable grades", "Chemical and wear resistance", "High strength, stiffness, or low-friction performance depending on material"],
      image: "/images/materials/cnc-plastics/PEEK%20%28Polyether%20Ether%20Ketone%29%20Series%201.webp",
      imageAlt: "PEEK high-performance plastic stock for CNC machining",
    },
  ],
};

export function CNCMaterials() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28"
      style={{ background: "#34312F",
      }}
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ marginBottom: "48px" }}
        >
          <h2 className="service-section-title text-white" style={{ fontSize: "46px", fontWeight: 700, letterSpacing: "-0.015em", marginBottom: "18px" }}>
            <EditableText path="materials.heading" defaultValue={DEFAULTS.heading} />
            <span className="service-title-accent">
              <EditableText path="materials.headingHighlight" defaultValue={DEFAULTS.headingHighlight} />
            </span>
          </h2>
          <p className="service-section-copy section-intro-copy--left">
            <EditableText path="materials.subheading" defaultValue={DEFAULTS.subheading} />
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-3">
            <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
              {DEFAULTS.materials.map((material, index) => (
                <button
                  key={material.name}
                  type="button"
                  aria-pressed={activeTab === index}
                  aria-controls={`cnc-material-panel-${material.id}`}
                  onClick={() => setActiveTab(index)}
                  className="whitespace-nowrap text-left transition-all duration-300"
                  style={{
                    padding: "14px 18px",
                    borderRadius: "12px",
                    fontSize: "14px",
                    fontWeight: activeTab === index ? 600 : 500,
                    background: activeTab === index ? "rgba(238,197,105,0.1)" : "transparent",
                    border: activeTab === index ? "1px solid rgba(238,197,105,0.4)" : "1px solid rgba(255,255,255,0.1)",
                    color: activeTab === index ? "#EEC569" : "#7A7A7C",
                  }}
                >
                  {material.name}
                </button>
              ))}
            </div>
          </div>

          {DEFAULTS.materials.map((activeMaterial, materialIndex) => {
            const contentPath = `materials.categories.${activeMaterial.id}`;
            return (
          <motion.div
            key={activeMaterial.id}
            id={`cnc-material-panel-${activeMaterial.id}`}
            role="region"
            aria-labelledby={`cnc-material-heading-${activeMaterial.id}`}
            hidden={activeTab !== materialIndex}
            initial={false}
            animate={{ opacity: activeTab === materialIndex ? 1 : 0, x: activeTab === materialIndex ? 0 : 20 }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-9"
            style={{
              background: "linear-gradient(to bottom, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
              borderRadius: "16px",
              padding: "36px",
              border: "1px solid rgba(238,197,105,0.2)",
            }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 id={`cnc-material-heading-${activeMaterial.id}`} style={{ fontSize: "24px", fontWeight: 600, color: "#FFFFFF", marginBottom: "14px" }}>
                  <EditableText path={`${contentPath}.title`} defaultValue={activeMaterial.title} />
                </h3>
                <p style={{ fontSize: "15px", lineHeight: 1.65, color: "#C5C6C9", marginBottom: "28px" }}>
                  <EditableText path={`${contentPath}.description`} defaultValue={activeMaterial.description} multiline />
                  {materialIndex === 0 && (
                    <>
                      {" "}
                      <Link href="/aluminum-cnc-machining" className="body-text-link body-text-link--dark group inline-flex items-center gap-2">
                        <EditableText path="materials.aluminumCta" defaultValue="Explore More" />
                        <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </Link>
                    </>
                  )}
                </p>
                <div className="mb-6">
                  <p className="text-base font-semibold leading-[1.4] md:text-[clamp(1rem,1.4vw,1.125rem)]" style={{ color: "#EEC569", marginBottom: "14px" }}>Available Grades</p>
                  <div className="flex flex-wrap gap-2">
                    {activeMaterial.types.map((type) => (
                      <span key={type} style={{ border: "1px solid rgba(238,197,105,0.4)", color: "#EEC569", background: "transparent", fontSize: "13px", padding: "6px 12px", borderRadius: "999px" }}>
                        {type}
                      </span>
                    ))}
                  </div>
                  {activeMaterial.reviewedGrades && (
                    <div className="mt-4">
                      <p className="mb-2 text-[14px] font-semibold leading-[1.65] text-[#EEC569]">Project-Reviewed Grades:</p>
                      <div className="flex flex-wrap gap-2">
                        {activeMaterial.reviewedGrades.map((type) => (
                          <span key={type} style={{ border: "1px solid rgba(238,197,105,0.4)", color: "#EEC569", background: "transparent", fontSize: "13px", padding: "6px 12px", borderRadius: "999px" }}>
                            {type}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <div>
                  <p className="text-base font-semibold leading-[1.4] md:text-[clamp(1rem,1.4vw,1.125rem)]" style={{ color: "#EEC569", marginBottom: "14px" }}>Key Properties</p>
                  <ul className="flex flex-col gap-3">
                    {activeMaterial.properties.map((property) => (
                      <li key={property} className="flex items-center gap-3" style={{ fontSize: "14px", color: "#C5C6C9" }}>
                        <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#EEC569", flexShrink: 0 }} />
                        {property}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="relative" style={{ minHeight: "280px", borderRadius: "12px", overflow: "hidden" }}>
                <EditableImage
                  path={`${contentPath}.image`}
                  defaultSrc={activeMaterial.image}
                  alt={activeMaterial.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </motion.div>
            );
          })}
        </div>
        <p className="service-section-copy section-intro-copy mt-10">
          <EditableText path="materials.specialtyDescription" defaultValue={DEFAULTS.specialtyDescription} multiline />
        </p>
        <div className="mt-6 flex justify-center">
          <Link href="/materials" className="body-text-link body-text-link--dark group inline-flex items-center gap-2">
            Explore Materials Library
            <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
