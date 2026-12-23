"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { EditableImage, EditableText } from "@/components/cms";
import { ServiceTable } from "@/components/ui/ServiceTable";

const GUIDELINES = [
  ["Internal corner radius", "R ≥ 0.5 mm where practical", "Better tool access"],
  ["Metal wall thickness", "≥ 0.5 mm", "Reduced vibration and distortion"],
  ["Plastic wall thickness", "≥ 1 mm", "Improved dimensional stability"],
  ["Small threaded features", "M1.6–M5; thread depth up to 2 × nominal diameter as a starting point", "Easier thread machining"],
  ["Larger threaded features", "M6 and above; blind or through holes", "Flexible thread configurations"],
  ["Hole design", "Hole diameter ≥ local material thickness where practical", "Easier drilling"],
  ["Deep holes", "Consider stepped geometry where function permits", "Reduced machining difficulty"],
  ["Pocket design", "Avoid deep, narrow pockets where possible", "Reduced tool deflection"],
  ["Engraving", "Text height ≥ 1 mm; depth ≤ 0.5 mm", "Improved legibility"],
  ["Tolerances", "Reserve tight tolerances for functional features", "Lower machining and inspection costs"],
];

export function CMMDesignGuidelines() {
  return (
    <section className="relative overflow-hidden bg-[#34312F] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="service-section-title text-left text-white md:text-center"
        >
          <EditableText path="designGuidelines.millingHeading" defaultValue="CNC Milling Design Guidelines for " />
          <span className="service-title-accent">
            <EditableText path="designGuidelines.millingHeadingHighlight" defaultValue="Cost-Efficient Production" />
          </span>
        </motion.h2>

        <ServiceTable
          columns={[
            { header: "Design Feature", width: "24%" },
            { header: "Recommended Guideline", width: "48%" },
            { header: "Manufacturing Benefit", width: "28%" },
          ]}
          rows={GUIDELINES.map((row, rowIndex) => row.map((cell, columnIndex) => (
            <EditableText key={columnIndex} path={`designGuidelines.millingRows.${rowIndex}.${columnIndex}`} defaultValue={cell} />
          )))}
          caption="CNC milling design guidelines and manufacturing benefits"
          variant="standard"
          className="mt-8"
        />

        <div className="mt-12 grid items-center gap-8 md:grid-cols-2 lg:gap-12">
          <div className="relative aspect-[3/2] overflow-hidden rounded-xl">
            <EditableImage
              path="designGuidelines.dfmImage"
              defaultSrc="/cnc-milling/apexbatch-complimentary-engineering-dfm-review.webp"
              alt="ApexBatch engineer reviewing a CNC part design on screen"
              fill
              sizes="(min-width: 1200px) 552px, (min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="section-card-title">
              <EditableText path="designGuidelines.dfmHeading" defaultValue="Complimentary DFM Review" />
            </p>
            <p className="service-section-copy mt-4">
              <EditableText
                path="designGuidelines.dfmDescription"
                defaultValue="Get practical engineering recommendations to identify manufacturing risks, simplify machining operations, and reduce unnecessary costs without compromising part functionality."
                multiline
              />
            </p>
            <Link href="https://app.apexbatch.com/" rel="nofollow" className="cta-primary mt-6">
              Request Your Free DFM Review
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
