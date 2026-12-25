"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { EditableImage, EditableText } from "@/components/cms";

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

const LABEL_STYLE = "mb-3.5 text-base font-semibold leading-[1.4] text-[#EEC569] md:text-[clamp(1rem,1.4vw,1.125rem)]";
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
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
              <div role="group" aria-label={heading} className="flex min-w-0 gap-2 overflow-x-auto pb-2 md:col-span-3 md:max-h-[400px] md:flex-col md:overflow-x-hidden md:overflow-y-auto md:pr-2 md:pb-0 md:[scrollbar-color:rgba(238,197,105,0.45)_transparent] md:[scrollbar-width:thin]">
                {materials[id].map((material) => (
                  <button
                    key={material.id}
                    type="button"
                    aria-pressed={activeMaterial === material.id}
                    aria-controls={`${process}-material-panel-${material.id}`}
                    onClick={() => setActiveMaterial(material.id)}
                    className="shrink-0 whitespace-nowrap text-left transition-all duration-300 md:whitespace-normal"
                    style={{
                      padding: "14px 18px",
                      borderRadius: "12px",
                      fontSize: "14px",
                      fontWeight: activeMaterial === material.id ? 600 : 500,
                      background: activeMaterial === material.id ? "rgba(238,197,105,0.1)" : "transparent",
                      border: activeMaterial === material.id ? "1px solid rgba(238,197,105,0.4)" : "1px solid rgba(255,255,255,0.1)",
                      color: activeMaterial === material.id ? "#EEC569" : "#7A7A7C",
                    }}
                  >
                    {material.name}
                  </button>
                ))}
              </div>

              <div className="min-w-0 md:col-span-9">
                {materials[id].map(({ id: materialId, name, grades, properties, applications, image, imageAlt }) => {
                  const path = `materials.${process}Items.${materialId}`;

                  return (
                    <article
                      key={materialId}
                      id={`${process}-material-panel-${materialId}`}
                      aria-labelledby={`${process}-material-heading-${materialId}`}
                      hidden={activeMaterial !== materialId}
                      className="rounded-2xl border border-[#EEC569]/20 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-6 md:p-9"
                    >
                      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                        <div className="min-w-0 space-y-6">
                          <h3 id={`${process}-material-heading-${materialId}`} className="font-semibold text-white">{name}</h3>
                          <div>
                            <p className={LABEL_STYLE}>{gradesLabel}</p>
                            <ul className="flex flex-wrap gap-2">
                              {grades.map((grade) => (
                                <li key={grade} className="rounded-full border border-[#EEC569]/40 px-3 py-1.5 text-[13px] text-[#EEC569]">{grade}</li>
                              ))}
                            </ul>
                            {materialId === "aluminum" && (
                              <Link
                                href="/blog/7075-aluminum-vs-6061-aluminum"
                                className="group mt-3 inline-flex items-center gap-2 text-sm font-normal text-[#C5C6C9] no-underline hover:text-white focus-visible:text-white"
                              >
                                Compare 6061 and 7075 aluminum
                                <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                              </Link>
                            )}
                          </div>
                          <div>
                            <p className={LABEL_STYLE}>Key Properties</p>
                            <p className="section-card-copy"><EditableText path={`${path}.properties`} defaultValue={properties} /></p>
                          </div>
                          <div>
                            <p className={LABEL_STYLE}>Common Applications</p>
                            <p className="section-card-copy"><EditableText path={`${path}.applications`} defaultValue={applications} /></p>
                            {materialId === "aluminum" && (
                              <Link href={aluminumHref} className="body-text-link body-text-link--dark group mt-3 inline-flex items-center gap-2">
                                <span>Explore Aluminum CNC Machining</span>
                                <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                              </Link>
                            )}
                          </div>
                        </div>
                        <div className="relative aspect-[4/3] overflow-hidden rounded-xl md:aspect-auto md:min-h-[280px]">
                          <EditableImage
                            path={`${path}.image`}
                            defaultSrc={image}
                            alt={imageAlt ?? `${name} stock for CNC ${process}`}
                            fill
                            sizes="(min-width: 1200px) 380px, (min-width: 768px) 45vw, 100vw"
                            className="object-cover"
                          />
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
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
