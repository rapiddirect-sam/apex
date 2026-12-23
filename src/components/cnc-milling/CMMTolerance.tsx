"use client";

import { motion } from "framer-motion";
import { EditableImage, EditableText } from "@/components/cms";
import { ServiceTable, type ServiceTableColumn } from "@/components/ui/ServiceTable";

const CAPABILITY_COLUMNS: ServiceTableColumn[] = [
  { header: "Capability", width: "31%" },
  { header: "3-Axis", align: "center", width: "23%" },
  { header: "4-Axis", align: "center", width: "23%" },
  { header: "5-Axis", align: "center", width: "23%" },
];

const CAPABILITY_ROWS = [
  ["Maximum part size", "6,000 × 3,000 × 400 mm", "600 × 600 × 400 mm", "500 × 500 × 400 mm"],
  ["General machining tolerance", "±0.05 mm", "±0.05 mm", "±0.05 mm"],
  ["Precision tolerance", "±0.01 mm", "±0.01 mm", "±0.01 mm"],
];

const SPECIFICATION_COLUMNS = [
  { header: "Specification", width: "60%" },
  { header: "Capability", width: "40%" },
];

const SPECIFICATION_ROWS = [
  ["Minimum part size", "1 × 1 × 1 mm"],
  ["Unspecified tolerances — metals", "ISO 2768-m"],
  ["Unspecified tolerances — plastics", "ISO 2768-c"],
  ["Minimum metal wall thickness", "0.3 mm"],
  ["Minimum plastic wall thickness", "0.5 mm"],
  ["Minimum drilled hole diameter", "0.5 mm"],
  ["Maximum drilled hole depth", "Up to 15 × hole diameter"],
  ["Precision machined surface roughness", "Ra 0.8 μm"],
];

function editableRows(rows: string[][], path: string) {
  return rows.map((row, rowIndex) => row.map((cell, columnIndex) => (
    <EditableText key={columnIndex} path={`${path}.${rowIndex}.${columnIndex}`} defaultValue={cell} />
  )));
}

export function CMMTolerance() {
  return (
    <section className="relative overflow-hidden bg-black py-20 sm:py-24 lg:py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto max-w-[1200px] px-6"
      >
        <h2 className="service-section-title text-white">
          <EditableText path="tolerance.capabilitiesHeading" defaultValue="CNC Milling " />
          <span className="service-title-accent">
            <EditableText path="tolerance.capabilitiesHighlight" defaultValue="Tolerances & Part Size Capabilities" />
          </span>
        </h2>

        <ServiceTable
          columns={CAPABILITY_COLUMNS}
          rows={editableRows(CAPABILITY_ROWS, "tolerance.axisComparison")}
          caption="CNC milling capabilities by axis count"
          variant="standard"
          className="mt-6"
        />

        <div className="mt-8 grid items-center gap-6 md:grid-cols-[minmax(0,0.44fr)_minmax(0,0.56fr)] lg:gap-10">
          <div className="relative aspect-[600/545] overflow-hidden rounded-xl">
            <EditableImage
              path="tolerance.specificationsImage"
              defaultSrc="/cnc-milling/cnc-milling-small-feature-machining.webp"
              alt="CNC milling spindle with a small cutting tool above a metal part"
              fill
              sizes="(min-width: 1200px) 490px, (min-width: 768px) 42vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className="section-card-title mb-4">
              <EditableText path="tolerance.specificationsHeading" defaultValue="Additional Machining Specifications" />
            </p>
            <ServiceTable
              columns={SPECIFICATION_COLUMNS}
              rows={editableRows(SPECIFICATION_ROWS, "tolerance.specifications")}
              caption="Additional CNC milling specifications"
              variant="compact"
            />
          </div>
        </div>

        <p className="section-support-copy mt-5">
          <EditableText
            path="tolerance.capabilityNote"
            defaultValue="General machining tolerance is a capability reference; unspecified drawing dimensions follow the applicable ISO standard. Extreme feature sizes and maximum machining dimensions require project-specific confirmation."
            multiline
          />
        </p>
      </motion.div>
    </section>
  );
}
