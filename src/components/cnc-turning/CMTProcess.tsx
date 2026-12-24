"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EditableText } from "@/components/cms";

const DEFAULTS = {
  heading: "How Our Online ",
  headingHighlight: "CNC Turning Service Works",
  ctaText: "Start Your Project",
  steps: [
    {
      number: "01",
      title: "Upload Your Design",
      description: "Submit CAD files, dimensioned drawings, material requirements, quantities, and finishing specifications.",
    },
    {
      number: "02",
      title: "Engineering Review & Quotation",
      description: "Receive manufacturing feedback, pricing, and a proposed production schedule. Complete RFQs target a response within 24 hours.",
    },
    {
      number: "03",
      title: "Production & Finishing",
      description: "Approve the specifications and manufacturing schedule. Selected CNC machining projects can be completed in as little as 1–5 business days.",
    },
    {
      number: "04",
      title: "Inspection & Delivery",
      description: "Receive finished components with the agreed quality documentation.",
    },
  ],
};

export function CMTProcess() {
  return (
    <section
      className="relative overflow-hidden bg-black py-20 sm:py-24 lg:py-28"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-left md:text-center lg:mb-16"
        >
          <h2 className="service-section-title text-white">
            <EditableText path="process.onlineHeading" defaultValue={DEFAULTS.heading} />
            <span className="service-title-accent">
              <EditableText path="process.onlineHeadingHighlight" defaultValue={DEFAULTS.headingHighlight} />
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
                background: "#1A1918",
                borderRadius: "16px",
                padding: "28px",
                border: "1px solid rgba(208,153,71,0.2)",
              }}
            >
              <div
                style={{
                  fontSize: "48px",
                  fontWeight: 700,
                  color: "rgba(208,153,71,0.35)",
                  lineHeight: 1,
                  marginBottom: "16px",
                }}
              >
                <EditableText path={`process.onlineSteps.${index}.number`} defaultValue={step.number} />
              </div>
              <h3 style={{ fontSize: "18px", fontWeight: 600, color: "#D09947", marginBottom: "12px" }}>
                <EditableText path={`process.onlineSteps.${index}.title`} defaultValue={step.title} />
              </h3>
              <p style={{ fontSize: "15px", lineHeight: 1.65, color: "#C5C6C9" }}>
                <EditableText path={`process.onlineSteps.${index}.description`} defaultValue={step.description} multiline />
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
          <Link
            href="https://app.apexbatch.com/"
            className="cta-primary group"
          >
            <EditableText path="process.ctaText" defaultValue={DEFAULTS.ctaText} />
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
