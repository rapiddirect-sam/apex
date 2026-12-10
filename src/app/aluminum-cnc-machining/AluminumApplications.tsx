"use client";

import Image from "next/image";
import Link from "next/link";
import { EditableText } from "@/components/cms";
import { ServiceTable } from "@/components/ui/ServiceTable";

const PART_TYPES = [
  [
    "Custom Aluminum Housings and Enclosures",
    "Machined cavities, threaded holes, mounting faces and sealing interfaces",
    "Electronics, automation equipment and industrial systems",
  ],
  [
    "Brackets and Mounts",
    "Precision hole patterns, locating features and multi-face machining",
    "Automotive, robotics and machinery",
  ],
  [
    "Frames, Plates and Fixtures",
    "Flat surfaces, alignment features and precision mounting holes",
    "Machine bases, assembly fixtures and production equipment",
  ],
  [
    "Shafts, Spacers and Sleeves",
    "Turned diameters, grooves, threads and precision bores",
    "Drive systems and mechanical assemblies",
  ],
  [
    "Heat Sinks and Thermal Components",
    "Machined profiles, fins and mounting interfaces",
    "Electronics, power equipment and thermal management",
  ],
];

const EXAMPLES = [
  {
    src: "/aluminum-cnc-machining/white-powder-coated-6082-aluminum-component.webp",
    alt: "White powder-coated 6082 aluminum component with machined cavities and mounting features",
    caption: "6082 Aluminum · White Powder Coating",
  },
  {
    src: "/aluminum-cnc-machining/7075-aluminum-cnc-machined-ring-ra-1-6.webp",
    alt: "Nickel-plated 7075 aluminum CNC-machined ring with Ra 1.6 surface finish",
    caption: "7075 Aluminum · Nickel-Plated · Ra 1.6",
  },
  {
    src: "/aluminum-cnc-machining/polished-6061-aluminum-cnc-machined-component.webp",
    alt: "Polished 6061 aluminum CNC-machined component with complex structural features",
    caption: "6061 Aluminum · Polished Finish",
  },
];

export function AluminumApplications() {
  const rows = PART_TYPES.map((row, rowIndex) =>
    row.map((cell, columnIndex) => (
      <EditableText
        key={`${rowIndex}-${columnIndex}`}
        path={`aluminumApplications.rows.${rowIndex}.${columnIndex}`}
        defaultValue={cell}
        multiline
      />
    )),
  );

  return (
    <section className="bg-black py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="text-left lg:text-center">
          <h2 className="service-section-title text-white lg:mx-auto lg:max-w-4xl">
            <EditableText path="aluminumApplications.headingPrefix" defaultValue="Custom Aluminum Parts for " />
            <span className="service-title-accent">
              <EditableText path="aluminumApplications.headingHighlight" defaultValue="Industrial Applications" />
            </span>
          </h2>
          <p className="service-section-copy mt-6 md:max-lg:max-w-[min(85%,48rem)] lg:mx-auto lg:max-w-[1000px] lg:text-balance">
            <EditableText
              path="aluminumApplications.description"
              defaultValue="We provide custom aluminum parts machining for industrial equipment, automation, robotics, automotive, aerospace and electronics applications. From compact electronic housings to large structural components, our custom aluminum machining services produce brackets, plates, fixtures, shafts and other precision parts to customer drawings."
              multiline
            />
          </p>
        </div>

        <div className="mt-12">
          <ServiceTable
            columns={[
              { header: "Part Type", width: "28%", tone: "primary" },
              { header: "Machining Features", width: "39%" },
              { header: "Common Applications", width: "33%" },
            ]}
            rows={rows}
            caption="Custom aluminum part types, machining features and industrial applications"
            headerCase="uppercase"
          />
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {EXAMPLES.map((example, index) => (
            <figure key={example.src} className="group relative aspect-[3/2] overflow-hidden rounded-lg bg-[#E0E3E8]">
                <Image
                  src={example.src}
                  alt={example.alt}
                  fill
                  sizes="(min-width: 1200px) 373px, (min-width: 768px) 33vw, 100vw"
                  className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-4 pb-4 pt-10 text-xs font-semibold uppercase tracking-[0.1em] text-white">
                <EditableText path={`aluminumApplications.images.${index}.caption`} defaultValue={example.caption} />
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link href="https://app.apexbatch.com/" rel="nofollow" className="cta-primary group text-center">
            <EditableText path="aluminumApplications.cta" defaultValue="Upload Your Drawing to Get a Quote" />
          </Link>
        </div>

      </div>
    </section>
  );
}
