import { EditableImage, EditableText } from "@/components/cms";
import { ServiceTable } from "@/components/ui/ServiceTable";

const INSPECTIONS = [
  {
    id: "material",
    name: "Material Verification",
    checks: "Material grade, sheet thickness, and specified certificates",
  },
  {
    id: "dimensions",
    name: "Dimensional Accuracy",
    checks: "Contours, hole diameters, slots, and feature positions",
  },
  {
    id: "edges",
    name: "Cut Edge Quality",
    checks: "Edge finish, burrs, dross, oxidation, and other material-specific cutting defects",
  },
  {
    id: "surface",
    name: "Surface Condition",
    checks: "Flatness, scratches, and specified cosmetic surfaces",
  },
];

const PHOTOS = [
  {
    id: "partInspection",
    src: "/laser-cutting/sheet-metal-laser-cutting-part-quality-inspection.webp",
    alt: "Inspector checking a laser-cut sheet metal part against a drawing",
  },
  {
    id: "caliperInspection",
    src: "/laser-cutting/laser-cut-parts-dimensional-inspection-using-digital-caliper.webp",
    alt: "Digital caliper measuring a laser-cut sheet metal part",
  },
];

export function LCQuality() {
  return (
    <section className="bg-[#34312F] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <h2 className="service-section-title">
          <EditableText path="quality.heading" defaultValue="Quality Control for " />
          <span className="service-title-accent">
            <EditableText path="quality.headingHighlight" defaultValue="Laser Cut Parts" />
          </span>
        </h2>
        <p className="service-section-copy section-intro-copy--left mt-6">
          <EditableText
            path="quality.introduction"
            defaultValue="Every project is inspected against the agreed dimensional, edge quality, and surface requirements."
          />
        </p>
        <div className="mt-10 grid items-center gap-8 lg:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] lg:gap-12">
          <ServiceTable
            caption="Quality Control for Laser Cut Parts"
            variant="compact"
            className="[&_table]:table-fixed [&_table]:break-words max-sm:[&_td]:px-2.5 max-sm:[&_th]:px-2.5"
            columns={[
              { header: "Inspection", width: "35%" },
              { header: "What We Check", width: "65%" },
            ]}
            rows={INSPECTIONS.map(({ id, name, checks }) => [
              <EditableText key="name" path={`quality.inspections.${id}.name`} defaultValue={name} />,
              <EditableText key="checks" path={`quality.inspections.${id}.checks`} defaultValue={checks} />,
            ])}
          />
          <div className="grid min-w-0 gap-4 sm:grid-cols-2">
            {PHOTOS.map(({ id, src, alt }) => (
              <div key={id} className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <EditableImage
                  path={`quality.${id}`}
                  defaultSrc={src}
                  alt={alt}
                  fill
                  sizes="(min-width: 1200px) 296px, (min-width: 1024px) 26vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-4xl text-center">
          <p className="service-section-copy">
            <EditableText
              path="quality.documentation"
              defaultValue="First-article inspection, dimensional reports, and material certificates are available according to your project requirements."
            />
            {" "}
            <EditableText
              path="quality.processLink"
              defaultValue="Learn more about our quality assurance process."
              linkText="quality assurance process"
              linkHref="/quality"
              linkClassName="body-text-link body-text-link--dark"
            />
          </p>
        </div>
      </div>
    </section>
  );
}
