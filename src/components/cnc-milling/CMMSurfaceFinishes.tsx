"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import { EditableImage, EditableText } from "@/components/cms";
import { ServiceTable } from "@/components/ui/ServiceTable";

const IMAGE_BASE = "https://apex-batch-images.s3.us-east-1.amazonaws.com/services/cnc-machining/6-finishing-services-";

const FINISHES = [
  {
    id: "anodizing", name: "Anodizing", image: "anodizing.webp",
    details: [
      ["Compatible Materials", "Aluminum, titanium"],
      ["Surface Roughness", "Ra 1.0–1.6 μm after pretreatment"],
      ["Finish", "Natural, colored, matte or glossy"],
    ],
    description: "Provides a protective oxide layer with decorative color options.",
  },
  {
    id: "hard-coat", name: "Hard Coat Anodizing", image: "Hard-Coat-Anodizing.webp",
    details: [
      ["Compatible Materials", "Aluminum"],
      ["Surface Roughness", "Ra 0.8–1.6 μm"],
      ["Coating Thickness", "20–60 μm"],
    ],
    description: "Enhances surface hardness and wear resistance.",
  },
  {
    id: "blasting", name: "Sand / Bead Blasting", image: "Bead-Blasting.webp",
    localImage: "/cnc-milling/cnc-milling-bead-blasting.webp",
    details: [
      ["Compatible Materials", "Metals, selected plastics"],
      ["Surface Roughness", "Ra 1.6–6.3 μm"],
      ["Finish", "Uniform matte or satin"],
    ],
    description: "Reduces visible machining marks and prepares surfaces for subsequent finishing.",
  },
  {
    id: "passivation", name: "Passivation", image: "laser-passivation.webp",
    details: [
      ["Compatible Materials", "Stainless steel"],
      ["Finish", "Minimal visible change"],
    ],
    description: "Removes free iron contamination to support corrosion resistance.",
  },
  {
    id: "electroplating", name: "Electroplating", image: "nickel-plating.webp",
    details: [
      ["Compatible Materials", "Steel, aluminum, brass and other compatible metals"],
      ["Coating Options", "Nickel, chrome, zinc"],
      ["Finish", "Matte, satin or glossy"],
    ],
    description: "Improves surface protection, wear resistance, and decorative appearance.",
  },
  {
    id: "powder-coating", name: "Powder Coating", image: "powder-coating.webp",
    details: [
      ["Compatible Materials", "Aluminum, steel and other compatible metals"],
      ["Finish", "Matte, satin, glossy or textured"],
    ],
    description: "Provides durable surface protection with customizable colors.",
  },
];

const ADDITIONAL_ROWS = [
  ["As Machined", "Metals, plastics", "1.6–3.2 for suitable metal parts", "Original machining texture"],
  ["Polishing", "Metals, selected plastics", "0.1–0.8", "Smooth or mirror-like finish"],
  ["Tumbling", "Small metal parts", "0.8–1.6", "Deburring and edge smoothing"],
  ["Electropolishing", "Stainless steel, selected aluminum alloys", "0.2–0.8", "Smooth, bright surface"],
  ["Chemical Conversion Coating (Alodine)", "Aluminum", "—", "Corrosion protection and electrical conductivity"],
  ["Brushing", "Metals", "0.8–1.6", "Directional surface texture"],
  ["Black Oxide", "Steel", "—", "Dark finish and corrosion protection with sealing"],
  ["Heat Treatment", "Steel, aluminum", "—", "Hardening, tempering or aging"],
  ["Painting", "Compatible metals, plastics", "—", "Decorative and protective coating"],
  ["PVD Coating", "Compatible metals", "—", "Wear resistance and functional or decorative finishes"],
];

export function CMMSurfaceFinishes() {
  return (
    <section className="relative overflow-hidden bg-black py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="text-left md:text-center">
          <h2 className="service-section-title text-white">
            <span className="service-title-accent">Surface Finishes</span> for CNC Milled Parts
          </h2>
          <p className="service-section-copy section-intro-copy mt-6">
            <EditableText
              path="finishes.millingIntroduction"
              defaultValue="Select surface finishes to meet your protection, wear resistance, appearance, and functional requirements."
              multiline
            />
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:mt-[72px] lg:grid-cols-3">
          {FINISHES.map(({ id, name, image, localImage, details, description }, index) => {
            const path = `finishes.millingProcesses.${id}`;
            const remoteImage = `${IMAGE_BASE}${image}`;

            return (
              <motion.article
                key={id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="group flex flex-col overflow-hidden rounded-xl border-2 border-[#D09947]/35 bg-[#1A1A1A] p-6 shadow-[0_14px_36px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D09947] hover:shadow-[0_0_50px_rgba(208,153,71,0.7),0_14px_36px_rgba(0,0,0,0.45)]"
              >
                <h3 className="section-card-title mb-5"><EditableText path={`${path}.name`} defaultValue={name} /></h3>
                <div className="relative mb-6 h-[180px] overflow-hidden rounded-lg">
                  <EditableImage
                    path={`${path}.image`}
                    defaultSrc={localImage ?? remoteImage}
                    retiredSources={localImage ? [remoteImage] : undefined}
                    alt={id === "electroplating" ? "Nickel-plated metal part" : name}
                    fill
                    sizes="(min-width: 1200px) 310px, (min-width: 1024px) 29vw, (min-width: 768px) 42vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <dl className="section-card-copy mb-5 space-y-2.5">
                  {details.map(([label, value], detailIndex) => (
                    <div key={label}>
                      <dt className="inline font-bold text-[#EEC569]">{label}:</dt>{" "}
                      <dd className="inline"><EditableText path={`${path}.details.${detailIndex}`} defaultValue={value} /></dd>
                    </div>
                  ))}
                </dl>
                <p className="section-card-copy mt-auto border-t border-white/10 pt-4">
                  <EditableText path={`${path}.description`} defaultValue={description} multiline />
                </p>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-12">
          <h3 className="service-subsection-title text-white">Additional Surface Finishing &amp; Post-Processing Options</h3>
          <details className="group mt-4">
            <summary className="inline-flex cursor-pointer list-none items-center gap-2 rounded py-2 text-sm font-semibold text-[#EEC569] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EEC569] [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">View Additional Finishing Options</span>
              <span className="hidden group-open:inline">Hide Additional Finishing Options</span>
              <ChevronDown aria-hidden="true" className="size-4 transition-transform group-open:rotate-180" />
            </summary>
            <ServiceTable
              columns={[
                { header: "Process", width: "24%" },
                { header: "Compatible Materials", width: "25%" },
                { header: "Reference Ra (μm)", width: "18%" },
                { header: "Key Benefits", width: "33%" },
              ]}
              rows={ADDITIONAL_ROWS}
              caption="Additional surface finishing and post-processing options for CNC milled parts"
              variant="standard"
              headerCase="uppercase"
              className="mt-4"
            />
          </details>
          <p className="section-support-copy mt-5">
            <EditableText
              path="finishes.millingReferenceNote"
              defaultValue="Surface roughness and coating thickness values are references. Standard as-machined surface roughness is Ra 3.2 μm for metals and Ra 3.2–6.4 μm for plastics unless otherwise specified."
              multiline
            />
          </p>
          <div className="mt-6 flex justify-center">
            <Link href="/surface-finishing" className="body-text-link body-text-link--dark group inline-flex items-center gap-2">
              <span>Explore All Surface Finishing Services</span>
              <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
