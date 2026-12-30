import Link from "next/link";
import { EditableImage, EditableText } from "@/components/cms";
import { ServiceTable } from "@/components/ui/ServiceTable";

const CAPABILITIES = [
  {
    id: "precision",
    title: "Precision Sheet Metal Cutting",
    image: "/laser-cutting/fiber-laser-cutting-machine-producing-precision-features-in-sheet-metal.webp",
    alt: "Fiber laser cutting machine producing precision features in sheet metal",
    description: "Our fiber laser cutting services produce detailed profiles, mounting holes, narrow slots, and complex internal cutouts with accurate feature positioning for reliable assembly.",
  },
  {
    id: "batch",
    title: "Flexible Batch Production",
    image: "/laser-cutting/batch-laser-cut-sheet-metal-parts-using-optimized-sheet-nesting.webp",
    alt: "Batch laser-cut sheet metal parts using optimized sheet nesting",
    description: "From prototype laser cutting to repeat orders, our custom sheet metal cutting service accommodates design revisions and multiple part numbers without dedicated stamping dies.",
    additionalCopy: "Optimized sheet nesting and cutting paths improve material utilization across high-mix, low-volume production.",
  },
];

const SPECIFICATIONS = [
  ["Maximum cutting size", "3000 × 1500 mm"],
  ["Contour tolerance", "±0.10 mm for suitable metal sheets from 0.2 to 2.0 mm thick"],
  ["Minimum hole diameter", "1 × material thickness; absolute minimum 0.60 mm"],
  ["Minimum slot width", "1 × material thickness; absolute minimum 0.20 mm"],
  ["Minimum feature or web width", "1 × material thickness; absolute minimum 0.20 mm"],
  ["Hole-to-hole and hole-to-edge spacing", "0.80 mm starting reference"],
  ["Recommended slot length-to-width ratio", "≤ 25:1"],
  ["Typical kerf width", "0.10–0.25 mm"],
  ["Cut edge quality", "Deburring, edge rounding, and additional edge preparation available"],
];

const TABLE_TITLE = "Laser Cutting Tolerances and Design Limits";

export function LCCapabilities() {
  return (
    <section className="bg-[#34312F] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-[952px]">
          <div className="text-left md:text-center">
            <h2 className="service-section-title">
              <EditableText path="capabilities.precisionHeading" defaultValue="Precision CNC " />
              <span className="service-title-accent">
                <EditableText path="capabilities.precisionHighlight" defaultValue="Laser Cutting Capabilities" />
              </span>
            </h2>
            <p className="service-section-copy section-intro-copy mt-[18px]">
              <EditableText
                path="capabilities.technologyIntro"
                defaultValue="Our CNC laser cutting services use fiber, CO₂, and Nd:YAG laser technologies to accommodate diverse material requirements, complex geometries, and flexible production volumes."
                multiline
              />
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:mt-[72px] md:grid-cols-2">
            {CAPABILITIES.map(({ id, title, image, alt, description, additionalCopy }) => {
              const path = `capabilities.cutting.${id}`;
              return (
                <article key={id} className="service-card flex flex-col">
                  <div className="service-card-media shrink-0">
                    <EditableImage
                      path={`${path}.image`}
                      defaultSrc={image}
                      alt={alt}
                      fill
                      sizes="(min-width: 1000px) 460px, (min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="service-card-content flex flex-1 flex-col">
                    <h3 className="service-card-title">
                      <EditableText path={`${path}.title`} defaultValue={title} />
                    </h3>
                    <p className="service-section-copy">
                      <EditableText path={`${path}.description`} defaultValue={description} multiline />
                    </p>
                    {additionalCopy && (
                      <p className="service-section-copy mt-6">
                        <EditableText path={`${path}.additionalCopy`} defaultValue={additionalCopy} multiline />
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <h3 className="service-subsection-title mx-auto mb-6 mt-10 max-w-[1000px] border-t border-white/10 pt-10">
          <EditableText path="capabilities.limitsHeading" defaultValue={TABLE_TITLE} />
        </h3>
        <div className="mx-auto max-w-[1000px]">
          <div>
            <ServiceTable
              caption={TABLE_TITLE}
              variant="compact"
              className="[&_table]:table-fixed [&_table]:break-words max-sm:[&_td]:px-2.5 max-sm:[&_th]:px-2.5"
              columns={[
                { header: "Technical Specification", width: "40%" },
                { header: "ApexBatch Capability", width: "60%" },
              ]}
              rows={SPECIFICATIONS.map(([label, value], index) => [
                <EditableText key="label" path={`capabilities.limits.${index}.label`} defaultValue={label} />,
                <EditableText
                  key="value"
                  path={`capabilities.limits.${index}.value`}
                  defaultValue={value}
                  className={index < 2 ? "font-semibold text-white" : undefined}
                />,
              ])}
            />
            <p className="section-support-copy mt-5">
              <EditableText
                path="capabilities.materialLimitsNote"
                defaultValue="These specifications apply to the laser cutting of metal sheets. Cutting limits for acrylic and other non-metallic materials are established according to project requirements."
                multiline
              />
            </p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="relative aspect-[3/2] overflow-hidden rounded-xl border border-white/10">
              <EditableImage
                path="capabilities.sheetLoadingImage"
                defaultSrc="/laser-cutting/loading-large-cnc-laser-cutting-sheet-metal.webp"
                alt="Loading a large metal sheet onto a CNC laser cutting machine"
                fill
                sizes="(min-width: 1048px) 488px, (min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[3/2] overflow-hidden rounded-xl border border-white/10">
              <EditableImage
                path="capabilities.dfmMachineImage"
                defaultSrc="/laser-cutting/apexbatch-operator-in-front-of-fiber-laser-cutting-machine.webp"
                alt="ApexBatch operator in front of a fiber laser cutting machine"
                fill
                sizes="(min-width: 1048px) 488px, (min-width: 768px) 50vw, 100vw"
                className="object-cover"
                style={{ filter: "brightness(1.06) contrast(0.95) saturate(0.93)" }}
              />
            </div>
          </div>
          <div className="mx-auto mt-8 max-w-3xl text-center">
            <p className="service-section-copy">
              <EditableText
                path="capabilities.dfmDescription"
                defaultValue="Need tighter tolerances, smoother edges, or improved flatness? Our engineers will assess your critical features and recommend an appropriate manufacturing solution before production."
                multiline
              />
            </p>
            <Link href="https://app.apexbatch.com/" className="cta-primary mt-6">
              <EditableText path="capabilities.dfmCta" defaultValue="Request a Complimentary DFM Review" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
