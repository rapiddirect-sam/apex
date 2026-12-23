"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { EditableText, EditableImage } from "@/components/cms";
import { useCMS } from "@/contexts/CMSContext";

const DEFAULTS = {
  backgroundImage: "/quality/apexbatch-cnc-machining-workshop-with-operators.webp",
  heading: "Ready to Start Your CNC Milling Project?",
  description: "Upload your CAD files and drawings. ApexBatch will review your geometry, material, tolerance, surface finish, and production requirements before providing a detailed quote.",
  primaryCta: "Upload CAD Files",
  secondaryCta: "Get CNC Milling Quote",
};

export function CMMCTA({
  contentDefaults,
  contentPath = "cta",
  animation,
}: {
  contentDefaults?: Partial<typeof DEFAULTS>;
  contentPath?: string;
  animation?: typeof import("framer-motion").motion.div;
} = {}) {
  const { isEditMode } = useCMS();
  const defaults = { ...DEFAULTS, ...contentDefaults };
  const isMillingFinal = contentPath === "cta.millingFinal";
  const Container = animation ?? "div";

  return (
    <section className="relative overflow-hidden" style={{ padding: "120px 0" }}>
      <div className={`absolute inset-0${isEditMode ? " z-[1]" : ""}`}>
        <EditableImage
          path="cta.backgroundImage"
          defaultSrc={defaults.backgroundImage}
          alt="CNC Manufacturing"
          fill
          sizes="100vw"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(to right, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.8) 50%, rgba(0,0,0,0.6) 100%)",
          }}
        />
      </div>

      <div
        className={`relative max-w-[1200px] mx-auto px-6${
          isEditMode
            ? " z-[2] pointer-events-none [&_a]:pointer-events-auto [&_[data-editable-text]]:pointer-events-auto [&_.cms-editable-image]:pointer-events-auto"
            : ""
        }`}
      >
        <Container
          {...(animation && { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } })}
          className={isMillingFinal ? "mx-auto w-full text-center md:w-[85%] lg:w-[80%]" : "mx-auto w-[80%] text-center"}
        >
          <h2
            className={isMillingFinal ? "service-section-title mb-[18px] text-center text-white" : "text-center text-white"}
            style={isMillingFinal ? undefined : { fontSize: "46px", fontWeight: 700, letterSpacing: "-0.015em", lineHeight: 1.1, marginBottom: "18px" }}
          >
            <EditableText path={`${contentPath}.heading`} defaultValue={defaults.heading} />
          </h2>
          <p className="text-center" style={{ fontSize: "18px", lineHeight: 1.6, color: "#C5C6C9", marginBottom: "36px" }}>
            <EditableText path={`${contentPath}.description`} defaultValue={defaults.description} multiline />
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="https://app.apexbatch.com/"
              className="cta-primary group"
            >
              <EditableText path={`${contentPath}.primaryCta`} defaultValue={defaults.primaryCta} />
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/contact"
              rel="nofollow"
              className="cta-secondary"
            >
              <EditableText path={`${contentPath}.secondaryCta`} defaultValue={defaults.secondaryCta} />
            </Link>
          </div>
        </Container>
      </div>
    </section>
  );
}

export function MillingFinalCTA() {
  return (
    <CMMCTA
      contentPath="cta.millingFinal"
      contentDefaults={{
        heading: "Ready to Manufacture Your CNC Milled Parts?",
        description: "Get engineering-reviewed pricing and practical manufacturing recommendations through our custom CNC milling services.",
        primaryCta: "Request a Production Quote",
        secondaryCta: "Contact Our Team",
      }}
    />
  );
}
