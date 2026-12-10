"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EditableText } from "@/components/cms";
import { ServiceTable } from "@/components/ui/ServiceTable";

const CAPABILITIES = [
  ["3-Axis CNC Milling", "Up to 6,000 × 3,000 × 400 mm"],
  ["4-Axis CNC Milling", "Up to 600 × 600 × 400 mm"],
  ["5-Axis CNC Milling", "Up to 500 × 500 × 400 mm"],
  ["Maximum CNC Turning Size", "Ø800 × 1,500 mm"],
  ["Precision Machining", "±0.01 mm on agreed critical dimensions"],
  ["Fine-Feature Precision", "Down to 0.003 mm for applicable features"],
  ["Minimum Wall Thickness", "0.3 mm for suitable geometries"],
];

const MILLING_METHODS = [
  { title: "3-axis milling:", description: "For plates, brackets, pockets, holes and standard prismatic parts." },
  { title: "4-axis milling:", description: "For components with angled features, radial holes and features distributed across multiple faces." },
  { title: "5-axis aluminum machining:", description: "For complex surfaces, angled features and multi-face geometries. Fewer setups can help maintain positional accuracy across critical features." },
];

export function AluminumCapabilities() {
  const rows = CAPABILITIES.map((row, rowIndex) =>
    row.map((cell, columnIndex) => (
      <EditableText
        key={`${rowIndex}-${columnIndex}`}
        path={`aluminumCapabilities.rows.${rowIndex}.${columnIndex}`}
        defaultValue={cell}
        multiline
      />
    )),
  );

  return (
    <section className="bg-[#34312F] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] lg:gap-x-12">
          <div>
            <h2 className="service-section-title text-white">
              <EditableText path="aluminumCapabilities.headingPrefix" defaultValue="Aluminum CNC " />
              <span className="service-title-accent">
                <EditableText path="aluminumCapabilities.headingHighlight" defaultValue="Machining Capabilities" />
              </span>
            </h2>
            <p className="service-section-copy mt-6 md:max-w-[min(85%,48rem)] lg:max-w-none">
              <EditableText
                path="aluminumCapabilities.description"
                defaultValue="Our aluminum CNC service combines multi-axis milling and precision turning."
                multiline
              />
            </p>
            <p className="service-section-copy mt-4 md:max-w-[min(70%,34rem)] lg:max-w-none">
              <EditableText
                path="aluminumCapabilities.toleranceNote"
                defaultValue="General dimensional tolerances follow ISO 2768-m unless otherwise specified. Tighter tolerances are reviewed against material, geometry, feature size and inspection requirements."
                multiline
              />
            </p>
          </div>

          <div className="min-w-0">
            <ServiceTable
              variant="compact"
              columns={[
                { header: "Capability", width: "45%", tone: "primary" },
                { header: "Specification", width: "55%" },
              ]}
              rows={rows}
              caption="Aluminum CNC machining capabilities and specifications"
            />
          </div>

        </div>

        <div className="mt-16 space-y-16">
          <article className="grid min-w-0 items-center gap-8 md:grid-cols-2 md:gap-10 lg:gap-12">
            <div className="contents md:order-2 md:block">
            <h3 className="service-subsection-title">
              <EditableText path="aluminumCapabilities.milling.heading" defaultValue="Multi-Axis Aluminum CNC Milling" />
            </h3>
            <div className="order-2 md:order-none">
            <div className="space-y-4 md:mt-6">
              {MILLING_METHODS.map((method, index) => (
                <p key={method.title} className="service-section-copy">
                  <strong className="font-semibold text-white">
                    <EditableText path={`aluminumCapabilities.milling.methods.${index}.title`} defaultValue={method.title} />
                  </strong>{" "}
                  <EditableText path={`aluminumCapabilities.milling.methods.${index}.description`} defaultValue={method.description} multiline />
                </p>
              ))}
            </div>
            <Link
              href="https://apexbatch.com/cnc-milling"
              className="body-text-link body-text-link--dark group mt-6 inline-flex items-center gap-2 text-sm"
            >
              <EditableText path="aluminumCapabilities.milling.cta" defaultValue="Explore CNC Milling Services" />
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            </div>
            </div>
            <div className="order-1 w-full md:order-1">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <Image
                  src="/aluminum-cnc-machining/large-aluminum-part-cnc-machining-setup.webp"
                  alt="large-aluminum-part-cnc-machining-setup"
                  fill
                  sizes="(min-width: 1200px) 552px, (min-width: 768px) 50vw, calc(100vw - 48px)"
                  className="object-cover"
                />
              </div>
            </div>
          </article>

          <article className="grid min-w-0 items-center gap-8 md:grid-cols-2 md:gap-10 lg:gap-12">
            <div className="contents md:block">
            <h3 className="service-subsection-title">
              <EditableText path="aluminumCapabilities.turning.heading" defaultValue="Precision Aluminum CNC Turning" />
            </h3>
            <div className="order-2 md:order-none">
            <p className="service-section-copy md:mt-6">
              <EditableText
                path="aluminumCapabilities.turning.description"
                defaultValue="Our CNC turning capability produces cylindrical aluminum components such as shafts, bushings, sleeves, pins and connectors. Operations include diameter machining, grooves, threads and precision bores."
                multiline
              />
            </p>
            <Link
              href="https://apexbatch.com/cnc-turning"
              className="body-text-link body-text-link--dark group mt-6 inline-flex items-center gap-2 text-sm"
            >
              <EditableText path="aluminumCapabilities.turning.cta" defaultValue="Explore CNC Turning Services" />
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            </div>
            </div>
            <div className="order-1 min-w-0 md:order-none">
              <div className="relative aspect-[4/3] min-h-[240px] overflow-hidden rounded-xl sm:min-h-[320px] md:min-h-0">
                <Image
                  src="/aluminum-cnc-machining/apexbatch-aluminum-cnc-turning-machining-setup.webp"
                  alt="ApexBatch aluminum CNC turning setup with an aluminum workpiece held in a chuck beside the tool turret"
                  fill
                  sizes="(min-width: 1200px) 552px, (min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
