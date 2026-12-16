"use client";

import { motion } from "framer-motion";
import { ArrowRight, Lock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { EditableText } from "@/components/cms";

const DEFAULTS = {
  heading: "Why Choose ApexBatch for ",
  headingHighlight: "Custom CNC Machining Service?",
  reasons: [
    {
      title: "Free DFM Review",
      description: "Get engineering feedback on part geometry, materials, and tolerances before production to identify potential issues and improve manufacturability.",
      iconPath: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z",
    },
    {
      title: "Verified Quality Control",
      description: "Receive dimensional inspection records and material documentation to verify parts against agreed drawing requirements.",
      iconPath: "M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z",
    },
    {
      title: "Integrated Manufacturing",
      description: "Coordinate multiple manufacturing processes through one partner, reducing supplier handoffs and simplifying project management.",
      iconPath: "M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z",
    },
    {
      title: "Responsive Project Communication",
      description: "Get timely updates on technical questions, drawing revisions, production progress, and delivery arrangements through direct communication with our team.",
      iconPath: "M12.65 10C11.83 7.67 9.61 6 7 6c-3.31 0-6 2.69-6 6s2.69 6 6 6c2.61 0 4.83-1.67 5.65-4H17v4h4v-4h2v-4H12.65zM7 14c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z",
    },
  ],
  ctaTitle: "Ready to Start Your Project?",
  ctaDescription: "Upload your STEP/IGES files now for a professional manufacturing analysis and quote.",
  ctaButton: "Get a Quote",
  ipNote: "Strict IP Protection (NDA Available)",
};

export function CNCWhyChoose() {
  return (
    <section
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28"
      style={{ background: "#34312F" }}
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-left md:text-center"
          style={{ marginBottom: "64px" }}
        >
          <h2 className="service-section-title text-white" style={{ fontSize: "46px", fontWeight: 700, letterSpacing: "-0.015em" }}>
            <EditableText path="whychoose.heading" defaultValue={DEFAULTS.heading} />
            <span className="service-title-accent">
              <EditableText path="whychoose.headingHighlight" defaultValue={DEFAULTS.headingHighlight} />
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-x-10 gap-y-8 md:grid-cols-[minmax(0,2fr)_minmax(0,1.4fr)]">
          <div className="min-w-0">
            <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2">
          {/* Features */}
          {DEFAULTS.reasons.map((reason, index) => {
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="transition-all duration-300 hover:-translate-y-1"
                style={{ padding: "20px 0 0" }}
              >
                <div style={{ marginBottom: "16px" }}>
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="#FFFFFF">
                    <path d={reason.iconPath} />
                  </svg>
                </div>
                <h3 style={{ fontSize: "18px", fontWeight: 600, color: "#FFFFFF", marginBottom: "8px" }}>
                  <EditableText path={`whychoose.reasons.${index}.title`} defaultValue={reason.title} />
                </h3>
                <p style={{ fontSize: "13px", lineHeight: 1.6, color: "#FFFFFF" }}>
                  <EditableText path={`whychoose.reasons.${index}.description`} defaultValue={reason.description} multiline />
                </p>
              </motion.div>
            );
          })}

            </div>
          </div>

          {/* CTA Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center justify-center text-center self-center"
            style={{
              background: "linear-gradient(180deg, #0A1628 0%, #0D1117 100%)",
              borderRadius: "16px",
              padding: "40px 36px",
              border: "1px solid rgba(208,153,71,0.15)",
            }}
          >
            <p className="text-[19px] font-bold leading-[1.25] text-white md:text-[22px]" style={{ marginBottom: "14px" }}>
              <EditableText path="whychoose.ctaTitle" defaultValue={DEFAULTS.ctaTitle} />
            </p>
            <p style={{ fontSize: "14px", lineHeight: 1.6, color: "#FFFFFF", marginBottom: "28px" }}>
              <EditableText path="whychoose.ctaDescription" defaultValue={DEFAULTS.ctaDescription} multiline />
            </p>
            <Link
              href="https://app.apexbatch.com/"
              className="inline-flex items-center justify-center gap-2 w-full bg-[#D09947] hover:bg-[#EEC569] text-[#000000] font-semibold py-4 px-8 rounded text-sm transition-all uppercase tracking-wider group"
            >
              <EditableText path="whychoose.ctaButton" defaultValue={DEFAULTS.ctaButton} />
            </Link>
            <div className="flex items-center justify-center gap-2 mt-5" style={{ fontSize: "12px", color: "#6B7280" }}>
              <Lock className="w-3 h-3" />
              <span>
                <EditableText path="whychoose.ipNote" defaultValue={DEFAULTS.ipNote} />
              </span>
            </div>
          </motion.div>

        </div>
        <article className="mt-12 grid items-center gap-6 rounded-xl border border-[#D09947]/25 bg-[#171717] p-5 sm:p-7 md:grid-cols-[minmax(0,360px)_minmax(0,1fr)] md:gap-10 lg:mt-16 lg:p-8">
          <div className="relative order-1 aspect-[4/3] w-full max-w-[360px] overflow-hidden rounded-xl md:order-none">
            <Image
              src="/case-studies/cnc-machined-metal-motorcycle-assembly-component-emi.webp"
              alt="CNC-machined motorcycle assembly component for Electric MotoStudent ISAT"
              fill
              sizes="(min-width: 450px) 360px, calc(100vw - 90px)"
              className="object-cover"
            />
          </div>
          <div className="contents md:block">
            <h3 className="service-subsection-title">CNC Machining Case Study: Electric MotoStudent ISAT</h3>
            <div className="order-2 md:mt-4">
              <p className="service-section-copy">
                ApexBatch machined <strong className="font-semibold text-white">35 distinct part numbers</strong> in aluminum and steel for EMI’s electric motorcycle and shipped the full order in <strong className="font-semibold text-white">12 working days</strong>.
              </p>
              <Link href="/case-studies/cnc-machining-for-electric-motostudent-isat" className="body-text-link body-text-link--dark group mt-5 inline-flex items-center gap-2">
                Read the Full EMI Case Study
                <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
