"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { EditableText } from "@/components/cms";
import { ServiceTable } from "@/components/ui/ServiceTable";

const DEFAULTS = {
  heading: "Precision CNC Machining ",
  headingHighlight: "Tolerances and Part Size Capabilities",
  subheading: "ApexBatch supports precision CNC machining across a wide range of part sizes, including large-format components produced on selected 3-axis milling equipment.",
  toleranceData: [
    { specification: "General Machining Tolerance", capability: "±0.05 mm" },
    { specification: "Precision Machining Tolerance", capability: "±0.01 mm" },
    { specification: "Turning Roundness", capability: "0.005 mm" },
    { specification: "Maximum 3-Axis Milling Envelope", capability: "6000 × 3000 × 400 mm" },
    { specification: "Maximum Turning Size", capability: "Ø800 × 1500 mm" },
    { specification: "Special controlled features", capability: "Down to ±0.003 mm" },
  ],
};

export function CNCTolerance() {
  return (
    <section
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28"
      style={{ background: "#34312F",
      }}
    >
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-6 md:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="min-w-0"
        >
          <h2 className="service-section-title mb-[18px] text-white">
            <EditableText path="tolerance.heading" defaultValue={DEFAULTS.heading} />
            <span className="service-title-accent md:block">
              <EditableText path="tolerance.headingHighlight" defaultValue={DEFAULTS.headingHighlight} />
            </span>
          </h2>
          <p className="service-section-copy">
            <EditableText path="tolerance.subheading" defaultValue={DEFAULTS.subheading} multiline />
            {" "}Read our{" "}
            <Link href="/blog/cnc-machining-tolerances" className="body-text-link body-text-link--dark">
              CNC machining tolerance guide
            </Link>.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="min-w-0"
        >
          <ServiceTable
            caption="Precision CNC machining tolerances and part size capabilities"
            minTableWidth="100%"
            columns={[
              { header: "Specification", width: "50%" },
              { header: "Capability", width: "50%" },
            ]}
            rows={DEFAULTS.toleranceData.map((row, index) => [
              <EditableText key={`specification-${index}`} path={`tolerance.capabilities.${index}.specification`} defaultValue={row.specification} />,
              <EditableText key={`capability-${index}`} path={`tolerance.capabilities.${index}.capability`} defaultValue={row.capability} />,
            ])}
          />
        </motion.div>
      </div>
    </section>
  );
}
