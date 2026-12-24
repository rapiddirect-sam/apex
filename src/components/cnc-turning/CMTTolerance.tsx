import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EditableImage, EditableText } from "@/components/cms";
import { ServiceTable } from "@/components/ui/ServiceTable";

const PRECISION_CONTROLS = [
  {
    title: "Diameter & Fit",
    description: "Controlled shaft diameters, bores, and bearing seats for accurate assembly.",
  },
  {
    title: "Rotational Accuracy",
    description: "Roundness, coaxiality, and runout control for smooth rotation and reliable alignment.",
  },
  {
    title: "Thread & Surface Quality",
    description: "Accurate thread geometry and controlled surface roughness for mating and sealing interfaces.",
  },
];

const COLUMNS = [
  { header: "Specification", width: "60%" },
  { header: "Capability", width: "40%" },
];

const CAPABILITY_TABLES = [
  {
    id: "dimensionalTolerances",
    title: "Dimensional & Geometric Tolerances",
    rows: [
      ["General machining tolerance", "±0.05 mm"],
      ["Precision tolerance", "±0.01 mm"],
      ["Roundness", "0.005 mm"],
      ["Coaxiality", "0.01 mm"],
      ["Runout", "0.01 mm"],
      ["Unspecified tolerances — metals", "ISO 2768-m"],
      ["Unspecified tolerances — plastics", "ISO 2768-c"],
    ],
  },
  {
    id: "machiningLimits",
    title: "Machining Size & Feature Limits",
    rows: [
      ["Maximum turning size", "Ø800 × 1,500 mm"],
      ["Minimum turning diameter", "Ø1 mm"],
      ["Minimum metal wall thickness", "0.2 mm"],
      ["Minimum plastic wall thickness", "0.5 mm"],
      ["Minimum drilled hole diameter", "Ø0.3 mm"],
      ["Maximum length-to-diameter ratio", "15:1 with tailstock support"],
      ["Precision-turned surface roughness", "Ra 0.8 μm"],
    ],
  },
];

export function CMTTolerance() {
  return (
    <section className="relative overflow-hidden bg-black py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <h2 className="service-section-title max-w-4xl text-white">
          <EditableText path="tolerance.turningTitlePrefix" defaultValue="Precision CNC Turning Services: " />
          <span className="service-title-accent">
            <EditableText path="tolerance.turningTitleHighlight" defaultValue="Part Size & Tolerance Capabilities" />
          </span>
        </h2>

        <div className="mt-8 grid items-center gap-8 md:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] lg:gap-12">
          <div className="relative aspect-[3/2] overflow-hidden rounded-xl">
            <EditableImage
              path="tolerance.turningTurretImage"
              defaultSrc="/cnc-turning/cnc-turning-tool-turret-with-multiple-cutting-tools.avif"
              alt="CNC turning tool turret with multiple cutting tools"
              fill
              sizes="(min-width: 1200px) 500px, (min-width: 768px) 43vw, calc(100vw - 48px)"
              className="object-cover"
            />
          </div>
          <div className="min-w-0">
            <h3 className="service-subsection-title text-[22px]! md:text-[24px]!">
              <EditableText path="tolerance.precisionControlHeading" defaultValue="Precision Control for Fit & Function" />
            </h3>
            <dl className="mt-5 divide-y divide-white/10">
              {PRECISION_CONTROLS.map(({ title, description }, index) => (
                <div key={title} className="py-4 first:pt-0 last:pb-0">
                  <dt className="section-card-title">
                    <EditableText path={`tolerance.precisionControls.${index}.title`} defaultValue={title} />
                  </dt>
                  <dd className="section-card-copy mt-2">
                    <EditableText path={`tolerance.precisionControls.${index}.description`} defaultValue={description} multiline />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:gap-10">
          {CAPABILITY_TABLES.map(({ id, title, rows }) => (
            <div key={id} className="min-w-0">
              <h3 className="service-subsection-title mb-4 text-[22px]! md:text-[24px]!">
                <EditableText path={`tolerance.${id}.heading`} defaultValue={title} />
              </h3>
              <ServiceTable
                columns={COLUMNS}
                rows={rows.map((row, rowIndex) => row.map((cell, columnIndex) => (
                  <EditableText key={columnIndex} path={`tolerance.${id}.rows.${rowIndex}.${columnIndex}`} defaultValue={cell} />
                )))}
                caption={title}
                variant="compact"
              />
            </div>
          ))}
        </div>

        <p className="section-support-copy mt-5">
          <EditableText
            path="tolerance.turningCapabilityNote"
            defaultValue="General machining tolerances are capability references. Unspecified dimensions follow the applicable ISO tolerance standard. Critical tolerances and machining limits are confirmed during engineering review."
            multiline
          />
        </p>

        <div className="mt-8 flex justify-center">
          <Link href="https://app.apexbatch.com/" className="cta-primary group">
            <EditableText path="tolerance.turningQuoteCta" defaultValue="Request a CNC Turning Quote" />
            <ArrowRight aria-hidden="true" className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
