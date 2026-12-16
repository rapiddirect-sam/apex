"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { EditableText } from "@/components/cms";

const DEFAULTS = {
  heading: "How to Get a ",
  headingHighlight: "CNC Machining Quote",
  steps: [
    { number: "01", title: "Submit CAD Files and Drawings", description: "Upload 3D CAD files (STEP, IGES, or other supported formats) and dimensioned 2D drawings with your material, quantity, and tolerance requirements." },
    { number: "02", title: "Engineering Review and Quotation", description: "For complete RFQs, you can receive a quote with initial DFM feedback within" },
    { number: "03", title: "CNC Machining and Finishing", description: "Your parts are manufactured through CNC milling or turning, followed by agreed secondary machining and surface finishing." },
    { number: "04", title: "Quality Inspection and Delivery", description: "Finished parts are inspected against drawing requirements before shipment. Dimensional reports and material certificates are available as required." },
  ],
};

export function CNCProcess() {
  return (
    <section
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28"
      style={{ background: `radial-gradient(60% 50% at 50% 0%, rgba(249,235,188,0.08), rgba(0,0,0,0) 65%), #000000`,
      }}
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-left md:text-center"
          style={{ marginBottom: "64px" }}
        >
          <h2 className="service-section-title text-white" style={{ fontSize: "46px", fontWeight: 700, letterSpacing: "-0.015em" }}>
            <EditableText path="process.heading" defaultValue={DEFAULTS.heading} />
            <span className="service-title-accent">
              <EditableText path="process.headingHighlight" defaultValue={DEFAULTS.headingHighlight} />
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4" style={{ gap: "24px" }}>
          {DEFAULTS.steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative transition-all duration-300 hover:-translate-y-1"
              style={{
                background: "linear-gradient(to bottom, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
                borderRadius: "16px",
                padding: "28px",
                border: "1px solid rgba(208,153,71,0.2)",
              }}
            >
              <div style={{ fontSize: "48px", fontWeight: 700, color: "rgba(208,153,71,0.35)", lineHeight: 1, marginBottom: "16px" }}>
                {step.number}
              </div>
              <h3 style={{ fontSize: "18px", fontWeight: 600, color: "#D09947", marginBottom: "12px" }}>
                <EditableText path={`process.steps.${index}.title`} defaultValue={step.title} />
              </h3>
              <p style={{ fontSize: "15px", lineHeight: 1.65, color: "#C5C6C9" }}>
                {step.number === "02" ? (
                  <>
                    <EditableText path="process.quoteResponse.intro" defaultValue={step.description} />{" "}
                    <strong>24 hours</strong>.{" "}
                    <EditableText path="process.productionLeadTime.intro" defaultValue="Select CNC machining jobs can be completed in" />{" "}
                    <strong>1–5 business days</strong>.
                  </>
                ) : (
                  <EditableText path={`process.steps.${index}.description`} defaultValue={step.description} multiline />
                )}
              </p>
              {index < DEFAULTS.steps.length - 1 && (
                <div
                  className="hidden lg:block absolute top-1/2 -right-3 w-6 h-[2px]"
                  style={{ background: "linear-gradient(to right, #D09947, transparent)" }}
                />
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center"
          style={{ marginTop: "48px" }}
        >
          <Link href="https://app.apexbatch.com/" className="cta-primary">
            Upload Your Drawing to Get Started
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
