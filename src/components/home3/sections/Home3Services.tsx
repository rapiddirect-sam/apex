"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getImageUrl } from "@/lib/utils";
import { EditableText, EditableImage } from "@/components/cms";

const DEFAULTS = {
  titleWhite: "Our Manufacturing ",
  titleHighlight: "Capabilities",
  subtitle: "Everything You Need to Move from Design to Production",
  ctaText: "Need a custom solution?",
  ctaButton: "Consult Us",
  services: [
    {
      title: "CNC Machining",
      description: "Precision machining for complex geometries and tight tolerances.",
      image: "/cnc-machining/cnc-machined-metal-impeller.webp",
      retiredSources: [getImageUrl("home/3-our-services-cnc-machining.webp")],
      tags: ["3/4/5-Axis Machining", "Tight Tolerances", "Material Variety"],
      href: "/cnc-machining",
    },
    {
      title: "Sheet Metal",
      description: "Custom sheet metal fabrication for enclosures and structures.",
      image: "/sheet-metal/custom-sheet-metal-fabrication-parts.avif",
      retiredSources: [getImageUrl("home/3-our-services-sheet-metal.webp")],
      tags: ["Laser Cutting", "CNC Bending", "Welding & Assembly"],
      tagLinks: { "Laser Cutting": "/laser-cutting" } as Record<string, string>,
      href: "/sheet-metal-fabrication",
    },
    {
      title: "Plastic Molding",
      description: "Flexible plastic manufacturing for prototypes and production parts.",
      image: "/injection-molding/custom-plastic-injection-molded-housings-covers-connectors-handles.webp",
      retiredSources: [getImageUrl("home/3-our-services-injection-molding.webp")],
      tags: ["Vacuum Casting", "Injection Molding", "Insert Molding", "Overmolding"],
      href: "/injection-molding",
    },
    {
      title: "Metal Forming & Casting",
      description: "Cost-effective metal forming solutions for complex shapes and high-volume production.",
      image: getImageUrl("home/3-our-services-extrusion.webp"),
      tags: ["Extrusion", "Die Casting", "Post-Machining"],
    },
    {
      title: "Automation Module",
      description: "Custom automation solutions for flexible and efficient production.",
      image: "https://apex-batch-images.s3.us-east-1.amazonaws.com/cms/1773909609833-1773909609833-6c96x6rn.webp",
      tags: ["Low-Volume", "High-Mix", "Modular Assembly"],
    },
    {
      title: "Surface Finishing",
      description: "Professional surface treatment for enhanced durability.",
      image: "/cnc-milling/surface-finish-support.webp",
      retiredSources: [getImageUrl("home/3-our-services-surface-finishing.webp")],
      tags: ["Anodizing", "Powder Coating", "Electroplating"],
      href: "/surface-finishing"
    },
  ],
};

export function Home3Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden"
      style={{
        padding: "76px 0 76px",
        background: "#34312F",
      }}
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2
            className="text-white"
            style={{
              fontSize: "46px",
              fontWeight: 700,
              letterSpacing: "-0.015em",
            }}
          >
            <EditableText
              path="homeServices.titleWhite"
              defaultValue={DEFAULTS.titleWhite}
            />
            <span style={{ color: "#EEC569" }}>
              <EditableText
                path="homeServices.titleHighlight"
                defaultValue={DEFAULTS.titleHighlight}
              />
            </span>
          </h2>
          <p
            className="service-section-copy mx-auto"
            style={{
              maxWidth: "760px",
              marginTop: "18px",
            }}
          >
            <EditableText
              path="services.subtitle"
              defaultValue={DEFAULTS.subtitle}
            />
          </p>
        </motion.div>

        {/* Services Grid - 3x2 */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          style={{
            gap: "32px",
            marginTop: "72px",
          }}
        >
          {DEFAULTS.services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group transition-all duration-300 hover:-translate-y-1"
              style={{
                background: `
                  radial-gradient(
                    60% 50% at 50% 0%,
                    rgba(249,235,188,0.08),
                    rgba(0,0,0,0) 65%
                  ),
                  #0D0D0D
                `,
                borderRadius: "18px",
                border: "2px solid rgba(208,153,71,0.35)",
                boxShadow: "0 14px 36px rgba(0,0,0,0.45)",
                overflow: "hidden",
                minHeight: "440px",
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
              {/* Image with fade overlay */}
              <div className="relative overflow-hidden" style={{ height: "190px" }}>
                <EditableImage
                  path={`services.items.${index}.image`}
                  defaultSrc={service.image}
                  retiredSources={service.retiredSources}
                  alt={service.title}
                  fill
                  sizes="(min-width: 1200px) 380px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  style={{ objectFit: "cover" }}
                  className="transition-transform duration-500 group-hover:scale-105"
                />
                {/* Bottom fade overlay */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(to bottom, rgba(0,0,0,0), rgba(0,0,0,0.6))",
                  }}
                />
              </div>

              {/* Content */}
              <div style={{ padding: "24px" }}>
                {/* Title */}
                <h3
                  style={{
                    fontSize: "21px",
                    fontWeight: 600,
                    color: "#FFFFFF",
                    marginTop: "4px",
                  }}
                >
                  <EditableText
                    path={
                      index === 3
                        ? "homeServices.items.3.title"
                        : `services.items.${index}.title`
                    }
                    defaultValue={service.title}
                  />
                </h3>

                {/* Description */}
                <p
                  style={{
                    fontSize: "15px",
                    lineHeight: 1.65,
                    color: "#C5C6C9",
                    marginTop: "8px",
                    marginBottom: "16px",
                  }}
                >
                  <EditableText
                    path={`services.items.${index}.description`}
                    defaultValue={service.description}
                    multiline
                  />
                </p>

                {/* Capability Pills - outline style */}
                <div className="flex flex-wrap gap-2" style={{ marginBottom: "20px" }}>
                  {service.tags.map((tag, tagIndex) => {
                    const href = service.tagLinks?.[tag];
                    const pill = "rounded-full border border-[#EEC569]/50 px-2.5 py-1.5 text-[13px] text-[#F5D89A]";
                    const label = (
                      <EditableText
                        path={
                          index === 2 && tagIndex === 0
                            ? "homeServices.items.2.tags.0"
                            : `services.items.${index}.tags.${tagIndex}`
                        }
                        defaultValue={tag}
                      />
                    );
                    return href ? (
                      <Link
                        key={tagIndex}
                        href={href}
                        className={`${pill} transition-colors hover:border-[#EEC569] hover:bg-[#EEC569]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EEC569]`}
                      >
                        {label}
                      </Link>
                    ) : (
                      <span key={tagIndex} className={pill}>{label}</span>
                    );
                  })}
                </div>

                {/* Learn More Link - subtle */}
                {service.href ? (
                  <Link
                    href={service.href}
                    className="body-text-link body-text-link--dark inline-flex items-center gap-1.5 text-sm font-medium"
                    style={{
                      marginTop: "4px",
                    }}
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                ) : null}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
          style={{
            marginTop: "56px",
          }}
        >
          <p
            style={{
              color: "#A5A5A8",
              fontSize: "17px",
              marginBottom: "18px",
            }}
          >
            <EditableText
              path="services.ctaText"
              defaultValue={DEFAULTS.ctaText}
            />
          </p>
          <div className="inline-block">
            <Link
              href="/contact"
              rel="nofollow"
              className="cta-primary group"
            >
              <EditableText
                path="homeServices.ctaButton"
                defaultValue={DEFAULTS.ctaButton}
              />
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
