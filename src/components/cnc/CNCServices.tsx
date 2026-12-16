"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { EditableText } from "@/components/cms";

const DEFAULTS = {
  heading: "Our Custom CNC ",
  headingHighlight: "Machining",
  headingSuffix: " Services",
  subheading: "Our CNC milling and turning services cover prismatic, multi-face, and rotational components, from precision housings to shafts and bushings.",
  services: [
    {
      title: "CNC Milling (3-, 4-, and 5-Axis)",
      description:
        "Our CNC milling services cover precision plates, brackets, housings, fixtures, and complex structural components.",
      specs: ["3-axis, 4-axis, and 5-axis CNC milling", "Large-format and multi-face machining", "Precision machining for metal and plastic parts"],
      ctaText: "Explore CNC Milling Services",
      image: "/cnc-machining/apexbatch-5-axis-cnc-milling-machine-in-operation.webp",
      imageAlt: "ApexBatch 5-axis CNC milling machine machining a precision metal component",
    },
    {
      title: "CNC Turning and Mill-Turn Machining",
      description:
        "ApexBatch manufactures precision shafts, bushings, sleeves, pins, connectors, and other rotational components through CNC turning. Mill-turn capabilities also accommodate parts requiring milled flats, slots, and other off-axis features.",
      additionalDescription: "Swiss CNC machining is available for small-diameter and intricate components requiring precise machining.",
      specs: [],
      ctaText: "Explore CNC Turning Services",
      image: "/cnc-machining/apexbatch-cnc-turning-machine-chuck-machining-metal-part.webp",
      imageAlt: "ApexBatch CNC turning machine holding a cylindrical metal part for machining",
    },
  ],
};

export function CNCServices() {
  return (
    <section
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28"
      style={{ background: "#34312F",
      }}
    >
      <div className="max-w-[1000px] mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-left md:text-center"
        >
          <h2
            className="service-section-title text-white"
            style={{
              fontSize: "46px",
              fontWeight: 700,
              letterSpacing: "-0.015em",
            }}
          >
            <EditableText path="services.heading" defaultValue={DEFAULTS.heading} />
            <span className="service-title-accent">
              <EditableText path="services.headingHighlight" defaultValue={DEFAULTS.headingHighlight} />
            </span>
            <EditableText path="services.headingSuffix" defaultValue={DEFAULTS.headingSuffix} />
          </h2>
          <p
            className="service-section-copy section-intro-copy mt-[18px]"
          >
            <EditableText path="services.subheading" defaultValue={DEFAULTS.subheading} />
          </p>
        </motion.div>

        {/* Services Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2"
          style={{ gap: "32px", marginTop: "72px" }}
        >
          {DEFAULTS.services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group flex h-full flex-col"
              style={{ background: "#1A1A1A", overflow: "hidden" }}
            >
              <div className="relative shrink-0 overflow-hidden" style={{ height: "260px" }}>
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 767px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 style={{ fontSize: "24px", fontWeight: 700, color: "#FFFFFF", marginBottom: "16px" }}>
                  {index === 0 ? (
                    <Link
                      href="/cnc-milling"
                      className="body-text-link body-text-link--dark"
                    >
                      <EditableText path={`services.items.${index}.title`} defaultValue={service.title} />
                    </Link>
                  ) : index === 1 ? (
                    <Link
                      href="/cnc-turning"
                      className="body-text-link body-text-link--dark"
                    >
                      <EditableText path={`services.items.${index}.title`} defaultValue={service.title} />
                    </Link>
                  ) : (
                    <EditableText path={`services.items.${index}.title`} defaultValue={service.title} />
                  )}
                </h3>
                <p className="service-section-copy mb-6">
                  <EditableText path={`services.items.${index}.description`} defaultValue={service.description} multiline />
                </p>
                {service.additionalDescription && (
                  <p className="service-section-copy mb-6">
                    <EditableText
                      path={`services.items.${index}.additionalDescription`}
                      defaultValue={service.additionalDescription}
                      multiline
                    />
                  </p>
                )}
                {service.specs.length > 0 && (
                <ul className="service-section-copy mb-6 list-none space-y-2 p-0">
                  {service.specs.map((spec, specIndex) => (
                    <li key={spec} className="flex items-start gap-3">
                      <span aria-hidden="true" className="mt-[0.65em] h-2 w-2 shrink-0 rounded-full bg-[#D09947]" />
                      <EditableText path={`services.items.${index}.specs.${specIndex}`} defaultValue={spec} />
                    </li>
                  ))}
                </ul>
                )}
                <Link
                  href={index === 0 ? "/cnc-milling" : "/cnc-turning"}
                  className="body-text-link body-text-link--dark mt-auto inline-flex items-center gap-2 self-start"
                >
                  <EditableText path={`services.items.${index}.ctaText`} defaultValue={service.ctaText} />
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
        <p className="service-section-copy section-intro-copy mt-10">
          Not sure which process suits your part? Read our guide to{" "}
          <Link href="/blog/cnc-milling-vs-cnc-turning" className="body-text-link body-text-link--dark">
            make a choice between milling and turning
          </Link>.
        </p>
      </div>
    </section>
  );
}
