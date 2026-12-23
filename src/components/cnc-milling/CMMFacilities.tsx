"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { EditableImage, EditableText } from "@/components/cms";

const STATS = [
  { value: "50,000 m²", label: "Total Manufacturing Footprint" },
  { value: "8", label: "Specialized Production Workshops" },
  { value: "350+", label: "CNC Machines" },
  { value: "650+", label: "Manufacturing, Inspection & Supporting Equipment" },
];

const CAPABILITIES = [
  { title: "CNC Milling Workshop", description: "Dedicated production resources for diverse part geometries and batch sizes." },
  { title: "Multi-Axis Machining Centers", description: "Specialized 3-, 4- and 5-axis machining equipment." },
  { title: "Large-Format Gantry Machining", description: "Dedicated equipment for oversized components." },
];

const IMAGES = [
  { src: "/cnc-milling/apexbatch-cnc-machines-workshop.webp", alt: "Rows of CNC machines in the ApexBatch production workshop", className: "col-span-2 row-span-2 md:col-span-1 md:row-span-1 lg:col-span-2 lg:row-span-2" },
  { src: "/cnc-milling/multi-axis-cnc-milling-workholding.webp", alt: "Workholding setup for a metal component in a multi-axis CNC mill", className: "col-span-1" },
  { src: "/about/apexbatch-cnc-milling-workshop.avif", alt: "ApexBatch CNC Milling Workshop", className: "col-span-1" },
  { src: "/about/apexbatch-large-format-gantry-machining-workshop.avif", alt: "ApexBatch Large-Format Gantry Machining Workshop", className: "col-span-2 md:col-span-1 lg:col-span-2" },
];

export function CMMFacilities() {
  return (
    <section className="bg-[#34312F] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <h2 className="service-section-title text-white">
          <EditableText path="facilities.capacityHeading" defaultValue="CNC Milling " />
          <span className="service-title-accent">
            <EditableText path="facilities.capacityHighlight" defaultValue="Facilities & Scalable Production Capacity" />
          </span>
        </h2>
        <p className="service-section-copy section-intro-copy--left mt-6">
          <EditableText
            path="facilities.capacityIntroduction"
            defaultValue="As a CNC machining manufacturer based in Shenzhen, China, ApexBatch provides the equipment and production resources to support varied machining demands and growing production requirements."
            multiline
          />
        </p>

        <div className="mt-10">
          <dl className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {STATS.map(({ value, label }, index) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex min-h-[132px] flex-col items-center justify-center rounded-xl border border-[#D09947]/30 bg-gradient-to-b from-white/[0.06] to-white/[0.02] px-4 py-5 text-center"
              >
                <dt className="order-2 mt-2 text-xs uppercase tracking-[0.05em] text-[#A9A19A]">
                  <EditableText path={`facilities.capacityStats.${index}.label`} defaultValue={label} />
                </dt>
                <dd className="order-1 text-[28px] font-bold leading-[1.1] text-[#D09947]">
                  <EditableText path={`facilities.capacityStats.${index}.value`} defaultValue={value} />
                </dd>
              </motion.div>
            ))}
          </dl>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:items-center">
          <div className="grid gap-y-6 text-left md:max-lg:grid-cols-2 md:max-lg:gap-x-8 lg:order-2">
            {CAPABILITIES.map(({ title, description }, index) => (
              <div key={title}>
                <h3 className="section-card-title">
                  <EditableText path={`facilities.productionCapabilities.${index}.title`} defaultValue={title} />
                </h3>
                <p className="service-section-copy mt-2">
                  <EditableText path={`facilities.productionCapabilities.${index}.description`} defaultValue={description} multiline />
                </p>
              </div>
            ))}
            <div>
              <h3 className="section-card-title">Integrated Machining &amp; Secondary Operations</h3>
              <p className="service-section-copy mt-2">
                Our integrated{" "}
                <Link href="/cnc-machining" className="body-text-link body-text-link--dark">CNC machining services</Link>
                {" combine milling, "}
                <Link href="/cnc-turning" className="body-text-link body-text-link--dark">turning and mill-turn machining</Link>
                , finishing, and assembly to reduce supplier handoffs.
              </p>
            </div>
            <Link href="/about" className="body-text-link body-text-link--dark group inline-flex items-center gap-2 justify-self-start md:max-lg:col-span-2">
              <span>Explore Our Manufacturing Facilities</span>
              <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 max-md:order-first sm:gap-4 lg:order-1">
            {IMAGES.map(({ src, alt, className }, index) => (
              <div
                key={src}
                className={`relative min-h-[150px] overflow-hidden rounded-xl border border-white/10 md:min-h-[220px] lg:min-h-[150px] ${className}`}
              >
                <EditableImage
                  path={`facilities.productionImages.${index}.src`}
                  defaultSrc={src}
                  alt={alt}
                  fill
                  sizes={index === 0 || index === 3 ? "(max-width: 1024px) 100vw, 560px" : "(max-width: 1024px) 50vw, 280px"}
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
