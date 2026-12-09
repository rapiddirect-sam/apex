"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { EditableText } from "@/components/cms";
import { ServiceTable } from "@/components/ui/ServiceTable";
import { motion } from "@/components/ui/StaticMotion";

const FINISHED_PART_EXAMPLES = [
  {
    src: "/sheet-metal/sheet-metal-bending-multi-bend-bracket.webp",
    alt: "Black sheet metal bracket with multiple bends and installed hardware",
  },
  {
    src: "/sheet-metal/sheet-metal-chassis-bent-sidewalls-ventilation-holes.webp",
    alt: "Sheet metal chassis with bent sidewalls and ventilation holes",
  },
  {
    src: "/sheet-metal/sheet-metal-bending-ventilated-housing.webp",
    alt: "Formed sheet metal housing with ventilated panels",
  },
  {
    src: "/sheet-metal/sheet-metal-bending-flanged-brackets-multiple-bends.webp",
    alt: "Pair of sheet metal brackets with multiple bends and mounting holes",
  },
  {
    src: "/sheet-metal/sheet-metal-formed-clamp-slotted-tabs.webp",
    alt: "Curved sheet metal clamp with slotted mounting tabs",
  },
];

const DEFAULTS = {
  headingPrefix: "Bending ",
  headingHighlight: "Capacity at a Glance",
  description:
    "The manufacturing route starts with the finished requirement: material and thickness, final dimensions, cosmetic areas, quantity, and downstream operations.",
  rows: [
    { capability: "Forming method", reference: "CNC press brake bending and applicable forming tooling" },
    { capability: "Minimum sheet thickness", prefix: "From ", emphasis: "0.2 mm" },
    { capability: "Steel and stainless thickness", prefix: "Up to ", emphasis: "3.0 mm" },
    { capability: "Aluminum and copper thickness", prefix: "Up to ", emphasis: "6.0 mm" },
    { capability: "Maximum bend length", prefix: "Up to ", emphasis: "3000 mm" },
    { capability: "Minimum flange length", prefix: "From ", emphasis: "10 mm", suffix: " on suitable geometry" },
    { capability: "Supported bend angle", emphasis: "30°–180°", suffix: ", where applicable" },
    { capability: "Part complexity", reference: "Single bends, multi-bend components, return flanges, channels, panels, and formed assemblies" },
    { capability: "Order stage", reference: "Prototype, low-volume, and repeat production" },
  ],
  noteLead:
    "Need large metal bending services for a long panel, enclosure, or formed section?",
  noteDetail:
    "ApexBatch supports bend lengths up to 3000 mm. Send your drawing and requirements to confirm the right bending route for your part.",
};

export function BendingCapacity() {
  const rows = DEFAULTS.rows.map((row, index) => [
    <EditableText
      key={`capability-${index}`}
      path={`bendingCapacity.rows.${index}.capability`}
      defaultValue={row.capability}
    />,
    <>
      {row.reference ? (
        <EditableText
          path={`bendingCapacity.rows.${index}.reference`}
          defaultValue={row.reference}
          multiline
        />
      ) : (
        <>
          {row.prefix ? (
            <EditableText
              path={`bendingCapacity.rows.${index}.prefix`}
              defaultValue={row.prefix}
            />
          ) : null}
          {row.emphasis ? (
            <strong className="font-semibold text-white">
              <EditableText
                path={`bendingCapacity.rows.${index}.emphasis`}
                defaultValue={row.emphasis}
              />
            </strong>
          ) : null}
          {row.suffix ? (
            <EditableText
              path={`bendingCapacity.rows.${index}.suffix`}
              defaultValue={row.suffix}
            />
          ) : null}
        </>
      )}
    </>,
  ]);

  return (
    <section className="bg-black py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-4xl text-left lg:text-center"
        >
          <h2 className="service-section-title text-white">
            <EditableText path="bendingCapacity.headingPrefix" defaultValue={DEFAULTS.headingPrefix} />
            <span className="service-title-accent">
              <EditableText path="bendingCapacity.headingHighlight" defaultValue={DEFAULTS.headingHighlight} />
            </span>
          </h2>
          <p className="service-section-copy section-reading-copy mt-6 text-left lg:text-center">
            <EditableText
              path="bendingCapacity.description"
              defaultValue={DEFAULTS.description}
              multiline
              linkText="material and thickness"
              linkHref="/blog/metal-plate-vs-sheet-metal"
              linkClassName="body-text-link body-text-link--dark"
            />
          </p>
        </motion.div>

        <div className="mx-auto mt-12 max-w-[900px]">
          <ServiceTable
            columns={[
              { header: "Capability", width: "38%", tone: "primary" },
              { header: "ApexBatch Reference", width: "62%" },
            ]}
            rows={rows}
            caption="ApexBatch sheet metal bending capacity reference"
            minTableWidth="680px"
            headerCase="uppercase"
            bodyDensity="dense"
          />
        </div>

        <div className="mt-10 border-t border-white/10 pt-10">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#EEC569]">
            Examples of Our Finished Bent Sheet Metal Parts
          </p>
          <div className="mt-3 grid grid-cols-2 gap-4 md:grid-cols-5">
            {FINISHED_PART_EXAMPLES.map((example, index) => (
              <figure
                key={example.src}
                className={`group relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-[#1A1918] ${
                  index === 4
                    ? "col-span-2 w-[calc((100%-1rem)/2)] justify-self-center md:col-span-1 md:w-auto md:justify-self-stretch"
                    : ""
                }`}
              >
                <Image
                  src={example.src}
                  alt={example.alt}
                  fill
                  sizes="(min-width: 1024px) 216px, (min-width: 768px) 20vw, 45vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </figure>
            ))}
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-3xl text-center">
          <p className="service-section-copy section-reading-copy">
            <EditableText
              path="bendingCapacity.noteLead"
              defaultValue={DEFAULTS.noteLead}
              multiline
            />
          </p>
          <p className="service-section-copy section-reading-copy mt-4">
            <EditableText
              path="bendingCapacity.noteDetail"
              defaultValue={DEFAULTS.noteDetail}
              multiline
            />
          </p>
          <Link
            href="https://app.apexbatch.com/"
            rel="nofollow"
            className="cta-primary group mt-6"
          >
            Get a Quote
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
