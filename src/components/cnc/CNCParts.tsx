"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { EditableText, EditableImage } from "@/components/cms";
import { StaticImage } from "@/components/ui/StaticImage";

const DEFAULTS = {
  heading: "Custom CNC Machined Parts ",
  headingHighlight: "and Applications",
  subheading: "ApexBatch manufactures custom CNC machined parts for aerospace, medical equipment, automotive, electronics, and industrial automation, including structural components, precision housings, mounting parts, and shafts.",
  sourcingDescription: "Our high-mix, low-volume CNC machining capabilities accommodate varied part designs, materials, and order quantities, making it easier to source multiple custom components through one manufacturing partner.",
  parts: [
    {
      title: "Aerospace and UAV Structural Components",
      description: "5-axis CNC machined 7075 aluminum components designed for lightweight construction and high strength-to-weight performance.",
      tags: ["Material: 7075 Aluminum", "Tolerance: \u00B10.05 mm", "Process: 5-Axis CNC Machining"],
      image: "/cnc-machining/black-uav-structural-component.avif",
      imageAlt: "black UAV Structural Component",
      retiredImage: "https://apex-batch-images.s3.us-east-1.amazonaws.com/services/cnc-machining/4-UAV-structural components.webp",
    },
    {
      title: "Medical Equipment Housing",
      description: "Our medical CNC machining services support precision equipment housings and functional components requiring controlled dimensions and application-specific surface finishes.",
      tags: ["Material: 316 Stainless Steel", "Tolerance: \u00B10.015 mm", "Finish: Passivation"],
      image: "/cnc-machining/medical-equipment-housing.avif",
      imageAlt: "Medical Equipment Housing",
      retiredImage: "https://apex-batch-images.s3.us-east-1.amazonaws.com/services/cnc-machining/4-Medical-Device Housing.webp",
    },
    {
      title: "Automotive Sensor Mount",
      description: "Custom 6061 aluminum component with threaded features and black anodizing for surface protection and appearance.",
      tags: ["Material: 6061 Aluminum", "Tolerance: \u00B10.03 mm", "Finish: Black Anodizing"],
      image: "/cnc-machining/automotive-sensor-mount.webp",
      imageAlt: "Automotive Sensor Mount",
      retiredImage: "https://apex-batch-images.s3.us-east-1.amazonaws.com/services/cnc-machining/4-Automotive Sensor Mount.webp",
    },
  ],
};

const FINISHED_PART_EXAMPLES = [
  {
    src: "/cnc-machining/precision-cnc-machined-electronics-housing.webp",
    alt: "Precision CNC machined electronics housing with multi-face features",
  },
  {
    src: "/cnc-machining/custom-cnc-turned-machined-shaft-assembly.webp",
    alt: "Custom CNC turned and machined shaft assembly",
  },
  {
    src: "/cnc-machining/cnc-machined-metal-impeller.webp",
    alt: "CNC machined metal impeller with curved blades",
  },
  {
    src: "/cnc-machining/complex-cnc-machined-aluminum-bracket.webp",
    alt: "Complex CNC machined aluminum bracket with sculpted geometry",
  },
  {
    src: "/cnc-machining/large-diameter-cnc-machined-aluminum-ring.webp",
    alt: "Large-diameter CNC machined aluminum ring component",
  },
];

export function CNCParts() {
  return (
    <section
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28"
      style={{ background: "#000000" }}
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
            <EditableText path="parts.heading" defaultValue={DEFAULTS.heading} />
            <span className="service-title-accent">
              <EditableText path="parts.headingHighlight" defaultValue={DEFAULTS.headingHighlight} />
            </span>
          </h2>
          <p className="service-section-copy section-intro-copy mt-[18px]">
            <EditableText path="parts.subheading" defaultValue={DEFAULTS.subheading} />
          </p>
          <p className="service-section-copy section-intro-copy mt-6">
            <EditableText
              path="parts.sourcingDescription"
              defaultValue={DEFAULTS.sourcingDescription}
              linkText="low-volume CNC machining"
              linkHref="/blog/low-volume-cnc-machining"
              linkClassName="body-text-link body-text-link--dark"
              multiline
            />
          </p>
        </motion.div>

        {/* Parts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: "32px" }}>
          {DEFAULTS.parts.map((part, index) => (
            <motion.div
              key={part.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group transition-all duration-300 hover:-translate-y-1"
              style={{
                background: `radial-gradient(60% 50% at 50% 0%, rgba(249,235,188,0.08), rgba(0,0,0,0) 65%), #0D0D0D`,
                borderRadius: "18px",
                border: "2px solid rgba(208,153,71,0.35)",
                boxShadow: "0 14px 36px rgba(0,0,0,0.45)",
                overflow: "hidden",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.border = "3px solid #D09947";
                e.currentTarget.style.boxShadow = "0 0 50px rgba(208,153,71,0.7), 0 14px 36px rgba(0,0,0,0.45)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.border = "2px solid rgba(208,153,71,0.35)";
                e.currentTarget.style.boxShadow = "0 14px 36px rgba(0,0,0,0.45)";
              }}
            >
              <div className="relative overflow-hidden" style={{ height: "190px" }}>
                <EditableImage
                  path={`parts.items.${index}.image`}
                  defaultSrc={part.image}
                  retiredSources={[part.retiredImage, part.retiredImage.replaceAll(" ", "%20")]}
                  alt={part.imageAlt}
                  fill
                  sizes="(min-width: 1200px) 360px, (min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0), rgba(0,0,0,0.6))" }} />
              </div>
              <div style={{ padding: "24px" }}>
                <h3 className="section-card-title mb-2.5">
                  <EditableText path={`parts.items.${index}.title`} defaultValue={part.title} />
                </h3>
                <p className="section-card-copy mb-4">
                  <EditableText path={`parts.items.${index}.description`} defaultValue={part.description} multiline />
                </p>
                <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                  {part.tags.map((tag, tagIndex) => (
                    <li
                      key={tag}
                      className="rounded-full border border-[#EEC569]/50 bg-transparent px-2.5 py-1.5 text-[13px] leading-[1.65] text-[#F5D89A]"
                    >
                      {tag.slice(0, tag.indexOf(":"))}:{" "}
                      <EditableText path={`parts.items.${index}.specifications.${tagIndex}`} defaultValue={tag.slice(tag.indexOf(":") + 2)} />
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 border-t border-white/10 pt-10">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#EEC569]">
            More Examples of Our Precision CNC Machined Parts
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
                <StaticImage
                  defaultSrc={example.src}
                  alt={example.alt}
                  fill
                  sizes="(min-width: 1024px) 216px, (min-width: 768px) 20vw, 45vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </figure>
            ))}
          </div>
          <div className="mt-8 flex justify-center">
            <Link href="https://app.apexbatch.com/" className="cta-primary">
              Request a CNC Machining Quote
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
