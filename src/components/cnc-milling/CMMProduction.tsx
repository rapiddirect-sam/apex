"use client";

import { EditableText } from "@/components/cms";
import { EMICaseStudyCard } from "@/components/cnc/EMICaseStudyCard";
import { StaticImage } from "@/components/ui/StaticImage";
import { motion } from "@/components/ui/StaticMotion";

const PRODUCTION_OPTIONS = [
  {
    id: "prototype",
    title: "Prototype & Engineering Validation",
    description: "Validate your design using machined components in production-relevant materials.",
    details: ["Functional prototypes", "Assembly and fit testing", "Design iterations"],
    image: "/cnc-milling/prototyping-and-validation-for-automotive-parts.webp",
    alt: "Checking a prototype automotive part against its engineering drawing",
  },
  {
    id: "high-mix",
    title: "High-Mix, Low-Volume Production",
    description: "Our low-volume CNC machining capabilities simplify sourcing across multiple part numbers, materials, and finishes.",
    details: ["Flexible machining setups", "Coordinated production scheduling", "Part-level identification and packaging"],
    image: "/cnc-milling/high-mix-low-volume-production-parts.webp",
    alt: "Small batches of different CNC milled parts",
  },
  {
    id: "repeat-batch",
    title: "Repeat Batch Production",
    description: "Build on established manufacturing specifications as your production requirements evolve.",
    details: ["Approved machining and fixture strategies", "Controlled production specifications", "Repeat order planning"],
    image: "/cnc-milling/repeat-batch-production-parts.webp",
    alt: "Repeat batch of identical CNC milled brackets",
  },
];

export function CMMProduction() {
  return (
    <section className="bg-[#34312F] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mx-auto max-w-4xl text-left lg:text-center">
          <h2 className="service-section-title text-white">
            <EditableText path="millingProduction.heading" defaultValue="CNC Milling Services for " />
            <span className="service-title-accent">
              <EditableText path="millingProduction.headingHighlight" defaultValue="Prototypes and Repeat Production" />
            </span>
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PRODUCTION_OPTIONS.map(({ id, title, description, details, image, alt }, index) => {
            const path = `millingProduction.options.${id}`;
            return (
              <div key={id} className="flex flex-col gap-6 md:gap-8">
                <motion.article initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="flex-1 border border-white/10 bg-[#1A1918] p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-[#D09947]/50">
                  <h3 className="text-xl font-semibold text-white">
                    <EditableText path={`${path}.title`} defaultValue={title} />
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#C5C1BD]">
                    <EditableText
                      path={`${path}.description`}
                      defaultValue={description}
                      linkText={id === "high-mix" ? "low-volume CNC machining" : undefined}
                      linkHref={id === "high-mix" ? "/blog/low-volume-cnc-machining" : undefined}
                      linkClassName="body-text-link body-text-link--dark"
                      multiline
                    />
                  </p>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#C5C1BD] marker:text-[#EEC569]">
                    {details.map((detail, detailIndex) => (
                      <li key={detail}><EditableText path={`${path}.details.${detailIndex}`} defaultValue={detail} /></li>
                    ))}
                  </ul>
                </motion.article>
                <figure className="group relative aspect-[16/10] overflow-hidden rounded-lg border border-white/10 bg-[#1A1918] max-md:order-first">
                  <StaticImage path={`${path}.image`} defaultSrc={image} alt={alt} fill sizes="(min-width: 1200px) 368px, (min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                </figure>
              </div>
            );
          })}
        </div>

        <EMICaseStudyCard href="/case-studies/cnc-machining-for-electric-motostudent-isat" linkLabel="Explore the Full Case Study" imageFirstOnMobile>
          <p className="service-section-copy">
            ApexBatch machined <strong className="font-semibold text-white">35 distinct part numbers across three material grades</strong> — 5083 aluminum, C45 carbon steel, and 42CrMo4 alloy steel — for Electric MotoStudent ISAT&apos;s electric motorcycle project.
          </p>
          <p className="service-section-copy mt-4">
            Through flexible workholding, coordinated machining, and part-level inspection, the complete order was manufactured and dispatched within <strong className="font-semibold text-white">12 working days</strong>.
          </p>
        </EMICaseStudyCard>
      </div>
    </section>
  );
}
