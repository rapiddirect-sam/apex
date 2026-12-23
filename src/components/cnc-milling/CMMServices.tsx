"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { EditableText, EditableImage } from "@/components/cms";

const SERVICES = [
  {
    title: "3-Axis CNC Milling",
    description: "Cost-effective machining for accessible features and straightforward part geometries.",
    specs: ["Plates, brackets, housings and fixtures", "Large-format structural components", "Flat surfaces, pockets, slots and holes"],
    image: "/cnc-milling/3-axis-cnc-milling-machine.webp",
  },
  {
    title: "4-Axis CNC Milling",
    description: "Rotary positioning reduces manual repositioning and improves alignment between related features.",
    specs: ["Multi-sided components", "Radial hole patterns", "Angled and circumferential features"],
    image: "/cnc-milling/4-axis-cnc-milling.webp",
  },
  {
    title: "5-Axis CNC Milling",
    description: "Our 5-axis CNC milling service provides greater tool access for intricate geometries while reducing the need for multiple setups.",
    specs: ["Impellers and contoured components", "Complex lightweight structures", "Difficult-to-access machining features"],
    image: "/cnc-milling/5-axis-cnc-milling.webp",
  },
];

export function CMMServices() {
  return (
    <section className="relative overflow-hidden bg-[#34312F] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="service-section-title text-left text-white md:text-center"
        >
          <EditableText path="services.capabilitiesHeading" defaultValue="3-, 4- and 5-Axis " />
          <span className="service-title-accent">
            <EditableText path="services.capabilitiesHighlight" defaultValue="CNC Milling Capabilities" />
          </span>
        </motion.h2>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:mt-[72px]">
          {SERVICES.map((service, index) => {
            const contentPath = `services.axisCapabilities.${index}`;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex h-full flex-col overflow-hidden bg-[#1A1A1A]"
              >
                <div className="relative h-[220px] overflow-hidden">
                  <EditableImage
                    path={`${contentPath}.image`}
                    defaultSrc={service.image}
                    alt={service.title}
                    fill
                    sizes="(min-width: 1200px) 368px, (min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="section-card-title mb-4">
                    <EditableText path={`${contentPath}.title`} defaultValue={service.title} />
                  </h3>
                  <p className="section-card-copy mb-5">
                    <EditableText path={`${contentPath}.description`} defaultValue={service.description} multiline />
                  </p>
                  <ul className="section-card-copy space-y-2">
                    {service.specs.map((spec, specIndex) => (
                      <li key={spec} className="flex items-baseline gap-3">
                        <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-[#D09947]" />
                        <EditableText path={`${contentPath}.specs.${specIndex}`} defaultValue={spec} />
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-6">
                    <a href="https://app.apexbatch.com/" target="_blank" rel="noopener noreferrer" className="cta-primary">
                      Request a Quote
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <p className="service-section-copy section-intro-copy mt-8 text-left md:text-center">
          Not sure which CNC milling service suits your part?{" "}
          <Link href="/contact" className="body-text-link body-text-link--dark">Get engineering advice</Link>
          {" or learn "}
          <Link href="/blog/what-is-cnc-milling" className="body-text-link body-text-link--dark">how CNC milling works</Link>.
        </p>
      </div>
    </section>
  );
}
