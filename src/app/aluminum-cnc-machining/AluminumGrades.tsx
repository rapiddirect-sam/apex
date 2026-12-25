"use client";

import { useId, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronDown } from "lucide-react";
import { EditableText } from "@/components/cms";
import { ServiceTable } from "@/components/ui/ServiceTable";
import { useCMS } from "@/contexts/CMSContext";

const GRADES = [
  ["6061-T6 / T651", "Balanced strength, machinability and corrosion resistance. Good response to anodizing.", "General industrial parts, housings, brackets, fixtures and structural plates"],
  ["7075-T6 / T651", "High strength-to-weight ratio and good machinability. Higher material cost and greater attention to corrosion protection.", "Aerospace components, high-load structures and precision fixtures"],
  ["2024-T351 / T6", "High strength and fatigue resistance for repeated loading. Requires appropriate corrosion protection.", "Aerospace structures, mechanical fittings and fatigue-loaded components"],
  ["2014", "High strength and good machinability for mechanically demanding applications.", "Structural parts, heavy-duty fittings and precision mechanical components"],
  ["2017", "High-strength alloy with good machinability.", "Precision mechanical components and structural parts"],
  ["5052-H32", "Excellent corrosion resistance, good formability and moderate strength.", "Equipment enclosures, panels, covers and lightweight brackets"],
  ["5056-H24 / H32", "Good strength and corrosion resistance, including in marine environments.", "Marine fittings, corrosion-resistant components and equipment panels"],
  ["5083-H111", "High strength and excellent seawater corrosion resistance.", "Marine equipment, structural plates and corrosion-resistant brackets"],
  ["6060", "Good extrusion characteristics, surface quality and corrosion resistance.", "Lightweight frames, profile-based parts and equipment housings"],
  ["6063-T5 / T6", "Excellent extrusion characteristics, smooth surface finish and good anodizing response.", "Extruded frames, heat sinks and electronic housings"],
  ["6082-T6 / T651", "Good structural strength, machinability and corrosion resistance.", "Machine frames, structural brackets and mounting plates"],
  ["7050-T7451", "High strength, fracture toughness and resistance to stress-corrosion cracking.", "Aerospace structures and high-load fittings"],
  ["4032-T6", "High silicon content, good wear resistance and low thermal expansion.", "Pistons, compressor components and specialized mechanical parts"],
  ["1060", "Commercially pure aluminum with good electrical conductivity and corrosion resistance, but relatively low mechanical strength.", "Electrical components and lightweight, low-load parts"],
  ["3003-H14", "Good corrosion resistance, formability and moderate strength.", "Panels, covers, enclosures and lightweight equipment components"],
  ["MIC-6", "Cast tooling plate with good flatness and dimensional stability.", "Fixture bases, machine plates and inspection plates"],
];

const COMMON_GRADE_INDICES = [0, 1, 2, 5, 9, 10];
const GRADE_ORDER = [
  ...COMMON_GRADE_INDICES,
  ...GRADES.map((_, index) => index).filter((index) => !COMMON_GRADE_INDICES.includes(index)),
];

const COMPARISONS = [
  { grade: "6061-T6", description: "A versatile and economical choice for general-purpose parts requiring a balance of strength, machinability, corrosion resistance and anodizing." },
  { grade: "7075-T6", description: "Better suited to high-strength, lightweight structures where its additional mechanical performance justifies the higher material cost and corrosion-protection considerations." },
];

export function AluminumGrades() {
  const [expanded, setExpanded] = useState(false);
  const { isEditMode } = useCMS();
  const tableId = useId();
  const showAll = expanded || isEditMode;
  const visibleIndices = showAll ? GRADE_ORDER : COMMON_GRADE_INDICES;
  const rows = visibleIndices.map((rowIndex) =>
    GRADES[rowIndex].map((cell, columnIndex) => (
      <EditableText
        key={`${rowIndex}-${columnIndex}`}
        path={`aluminumGrades.rows.${rowIndex}.${columnIndex}`}
        defaultValue={cell}
        multiline
      />
    )),
  );

  return (
    <section className="bg-[#34312F] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="text-left lg:text-center">
          <h2 className="service-section-title">
            <EditableText path="aluminumGrades.headingPrefix" defaultValue="Aluminum Grades for " />
            <span className="service-title-accent">
              <EditableText path="aluminumGrades.headingHighlight" defaultValue="CNC Machining" />
            </span>
          </h2>
          <p className="service-section-copy mt-6 text-left md:max-lg:max-w-[min(85%,48rem)] lg:mx-auto lg:max-w-4xl lg:text-center">
            <EditableText
              path="aluminumGrades.description"
              defaultValue="ApexBatch machines a broad selection of aluminum alloys to meet different requirements for strength, weight, machinability, corrosion resistance and surface finishing."
              multiline
            />
          </p>
        </div>

        <h3 className="service-subsection-title mt-12 mb-6">
          <EditableText path="aluminumGrades.tableHeading" defaultValue="Available Aluminum Grades" />
        </h3>
        <div id={tableId}>
          <ServiceTable
            columns={[
              { header: "Aluminum Grade", width: "20%", tone: "primary" },
              { header: "Key Characteristics", width: "42%" },
              { header: "Good Fit For", width: "38%" },
            ]}
            rows={rows}
            caption="Available aluminum grades, key characteristics and applications for CNC machining"
            headerCase="uppercase"
          />
        </div>
        {!isEditMode && (
          <div className="mt-6 text-center">
            <button
              type="button"
              aria-expanded={showAll}
              aria-controls={tableId}
              onClick={() => setExpanded((value) => !value)}
              className="inline-flex items-center gap-2 rounded px-3 py-2 text-sm font-semibold text-[#EEC569] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EEC569]"
            >
              {expanded ? "Show Fewer Aluminum Grades" : "View All 16 Aluminum Grades"}
              <ChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`} />
            </button>
          </div>
        )}

        <div className="mt-12 grid items-center gap-8 md:grid-cols-2 md:gap-10 lg:gap-12">
          <div className="feature-media-responsive relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image
              src="/aluminum-cnc-machining/aluminum-bar-and-billet-stock-for-aluminum-cnc-machining.webp"
              alt="Aluminum bar and billet stock stored on racks for custom aluminum CNC machining"
              fill
              sizes="(min-width: 1200px) 552px, (min-width: 768px) 50vw, calc(100vw - 48px)"
              className="object-cover"
            />
          </div>
          <div>
        <div className="space-y-4">
          <p className="service-section-copy">
            <EditableText path="aluminumGrades.additionalStock" defaultValue="Additional registered stock options include 4047-T6, 6061-T651 super-flat plate and 5083 super-flat plate." multiline />
          </p>
          <p className="service-section-copy">
            <EditableText path="aluminumGrades.availability" defaultValue="Exact temper, stock form and material availability are confirmed during quotation. Some additional temper options, including 2024-T6 and 6063-T6, require project-specific confirmation." multiline />
          </p>
          <p className="service-section-copy">
            <EditableText
              path="aluminumGrades.extrusion"
              defaultValue="We also provide aluminum extrusion machining for custom frames, profiles and mounting components."
              linkText="aluminum extrusion"
              linkHref="https://apexbatch.com/aluminum-extrusion"
              linkClassName="body-text-link body-text-link--dark"
              multiline
            />
          </p>
        </div>
        <Link href="https://apexbatch.com/materials" className="body-text-link body-text-link--dark group mt-6 inline-flex items-center gap-2 text-sm">
          <EditableText path="aluminumGrades.cta" defaultValue="Browse Materials Library" />
          <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-12">
          <h3 className="service-subsection-title">
            <EditableText path="aluminumGrades.comparison.heading" defaultValue="6061 vs. 7075: Which Aluminum Should You Choose?" />
          </h3>
          <p className="service-section-copy section-intro-copy--left mt-4">
            <EditableText
              path="aluminumGrades.comparison.guideIntro"
              defaultValue="Both alloys are widely used for CNC aluminum parts but serve different engineering priorities. Our guide to 7075 aluminum vs 6061 aluminum explains the differences in strength, stiffness, corrosion resistance, and cost."
              linkText="7075 aluminum vs 6061 aluminum"
              linkHref="/blog/7075-aluminum-vs-6061-aluminum"
              linkClassName="body-text-link body-text-link--dark"
              multiline
            />
          </p>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {COMPARISONS.map((item, index) => (
              <div key={item.grade} className="rounded-xl bg-[#1A1918] p-6 sm:p-7">
                <h4 className="text-xl font-semibold text-[#EEC569]">
                  <EditableText path={`aluminumGrades.comparison.items.${index}.grade`} defaultValue={item.grade} />
                </h4>
                <p className="service-section-copy mt-3">
                  <EditableText path={`aluminumGrades.comparison.items.${index}.description`} defaultValue={item.description} multiline />
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
