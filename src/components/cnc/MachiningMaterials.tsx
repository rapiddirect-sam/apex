"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { EditableText } from "@/components/cms";
import { MaterialGrades, MaterialPanels, MATERIAL_LABEL_STYLE } from "@/components/ui/MaterialPanels";

export interface MachiningMaterial {
  id: string;
  name: string;
  grades: string[];
  properties: string;
  applications: string;
  image: string;
  imageAlt?: string;
}

type MaterialCategory = "metal" | "plastic";

const CATEGORIES = [
  { id: "metal", label: "Metals & Alloys", heading: "Metals & Alloys", gradesLabel: "Representative Grades" },
  { id: "plastic", label: "Engineering Plastics", heading: "Engineering Plastics & Composites", gradesLabel: "Grades / Options" },
] as const;

const SELECTED_STYLE = "border-[#EEC569]/40 bg-[#EEC569]/10 font-semibold text-[#EEC569]";
const BUTTON_STYLE = "border-white/10 text-[#C5C6C9] hover:border-[#EEC569]/40 hover:text-[#EEC569]";

export function MachiningMaterials({
  process,
  materials,
  headingPrefix,
  headingHighlight,
  headingSuffix,
  introduction,
  availability,
  aluminumHref,
  libraryHref,
}: {
  process: "milling" | "turning";
  materials: Record<MaterialCategory, MachiningMaterial[]>;
  headingPrefix: string;
  headingHighlight: string;
  headingSuffix?: string;
  introduction?: string;
  availability?: string;
  aluminumHref: string;
  libraryHref: string;
}) {
  const [activeCategory, setActiveCategory] = useState<MaterialCategory>("metal");
  const [activeMaterial, setActiveMaterial] = useState(materials.metal[0].id);

  return (
    <section className="relative overflow-hidden bg-[#34312F] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <h2 className="service-section-title text-white">
          <EditableText path={`materials.${process}HeadingPrefix`} defaultValue={headingPrefix} />
          <span className="service-title-accent">
            <EditableText path={`materials.${process}HeadingHighlight`} defaultValue={headingHighlight} />
          </span>
          {headingSuffix && <EditableText path={`materials.${process}HeadingSuffix`} defaultValue={headingSuffix} />}
        </h2>
        {introduction && (
          <p className="service-section-copy section-intro-copy--left mt-6">
            <EditableText path={`materials.${process}Introduction`} defaultValue={introduction} multiline />
          </p>
        )}

        <div role="group" aria-label="Material categories" className={`${introduction ? "mt-6" : "mt-8"} flex flex-wrap gap-3`}>
          {CATEGORIES.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={activeCategory === id}
              aria-controls={`${process}-materials-${id}`}
              onClick={() => {
                if (activeCategory === id) return;
                setActiveCategory(id);
                setActiveMaterial(materials[id][0].id);
              }}
              className={`rounded-full border px-7 py-3 text-sm uppercase tracking-[0.04em] transition-colors ${activeCategory === id ? SELECTED_STYLE : BUTTON_STYLE}`}
            >
              {label}
            </button>
          ))}
        </div>

        {CATEGORIES.map(({ id, heading, gradesLabel }) => (
          <div key={id} id={`${process}-materials-${id}`} hidden={activeCategory !== id} className="mt-10">
            <MaterialPanels
              materials={materials[id].map((material) => ({
                ...material,
                imageAlt: material.imageAlt ?? `${material.name} stock for CNC ${process}`,
              }))}
              idPrefix={process}
              contentPath={`materials.${process}Items`}
              groupLabel={heading}
              activeMaterial={activeMaterial}
              setActiveMaterial={setActiveMaterial}
              renderDetails={({ id: materialId, grades, properties, applications }, path) => (
                <>
                  <MaterialGrades label={gradesLabel} grades={grades}>
                    {materialId === "aluminum" && (
                      <Link
                        href="/blog/7075-aluminum-vs-6061-aluminum"
                        className="group mt-3 inline-flex items-center gap-2 text-sm font-normal text-[#C5C6C9] no-underline hover:text-white focus-visible:text-white"
                      >
                        Compare 6061 and 7075 aluminum
                        <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                      </Link>
                    )}
                  </MaterialGrades>
                  <div>
                    <p className={MATERIAL_LABEL_STYLE}>Key Properties</p>
                    <p className="section-card-copy"><EditableText path={`${path}.properties`} defaultValue={properties} /></p>
                  </div>
                  <div>
                    <p className={MATERIAL_LABEL_STYLE}>Common Applications</p>
                    <p className="section-card-copy"><EditableText path={`${path}.applications`} defaultValue={applications} /></p>
                    {materialId === "aluminum" && (
                      <Link href={aluminumHref} className="body-text-link body-text-link--dark group mt-3 inline-flex items-center gap-2">
                        <span>Explore Aluminum CNC Machining</span>
                        <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                      </Link>
                    )}
                  </div>
                </>
              )}
            />
          </div>
        ))}

        {availability && (
          <p className="section-support-copy mt-10 text-left md:text-center">
            <EditableText path={`materials.${process}Availability`} defaultValue={availability} multiline />
          </p>
        )}
        <div className={`${availability ? "mt-5" : "mt-10"} flex justify-center`}>
          <Link href={libraryHref} className="body-text-link body-text-link--dark group inline-flex items-center gap-2">
            <span>Explore Our Material Options</span>
            <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
