import Link from "next/link";
import { EditableImage, EditableText } from "@/components/cms";

const FINISHES = [
  {
    id: "powderCoating",
    name: "Powder Coating",
    image: "/images/surface-finishing/protective-coatings/surface-finishing-powder-coating.webp",
    specification: "RAL and Pantone colors, 60–100 μm for applicable specifications",
  },
  {
    id: "anodizing",
    name: "Anodizing",
    image: "/images/surface-finishing/aluminum-protection/surface-finishing-type-ii-anodizing.webp",
    specification: "Clear, black, and selected colors, 5–25 μm for conventional anodizing",
  },
  {
    id: "brushing",
    name: "Brushing and Polishing",
    image: "/images/surface-finishing/base-preparation/surface-finishing-brushing.webp",
    specification: "Directional or non-directional brushing, satin and mirror finishes",
  },
  {
    id: "passivation",
    name: "Passivation and Electropolishing",
    image: "/images/surface-finishing/base-preparation/surface-finishing-electropolishing.webp",
    specification: "Suitable stainless steel components",
  },
  {
    id: "plating",
    name: "Electroplating and E-Coating",
    image: "/images/surface-finishing/plating-treatments/electroplating-surface-finishing-service.webp",
    specification: "Protective and functional coatings for compatible metals",
  },
  {
    id: "marking",
    name: "Laser Marking and Engraving",
    image: "/images/surface-finishing/decoration-marking/surface-finishing-engraving-marking.webp",
    specification: "Serial numbers, logos, and traceability marks through our laser engraving services. For laser etching services, submit your artwork, marking depth, and desired contrast for engineering review.",
  },
];

export function LCFinishing() {
  return (
    <section className="bg-black py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <h2 className="service-section-title">
          <EditableText path="finishes.heading" defaultValue="Finishing Options and " />
          <span className="service-title-accent">
            <EditableText path="finishes.headingHighlight" defaultValue="Secondary Operations" />
          </span>
        </h2>
        <p className="service-section-copy mt-[18px]">
          <EditableText path="finishes.introduction" defaultValue="Order flat-cut parts or finished components ready for installation." />
        </p>
        <h3 className="service-subsection-title mt-10">
          <EditableText path="finishes.edgeHeading" defaultValue="Edge Preparation and Surface Finishing" />
        </h3>
        <p className="service-section-copy mb-6 mt-3">
          <EditableText
            path="finishes.edgeIntroduction"
            defaultValue="We offer deburring and edge rounding to remove sharp edges and residual burrs from laser-cut metal parts."
            multiline
          />
        </p>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {FINISHES.map(({ id, name, image, specification }) => {
            const path = `finishes.options.${id}`;
            return (
              <article
                key={id}
                className="rounded-xl border-2 border-[#D09947]/35 bg-[#1A1A1A] p-6 shadow-[0_14px_36px_rgba(0,0,0,0.45)] transition-colors hover:border-[#D09947]"
              >
                <div>
                  <h4 className="section-card-title mb-3">
                    <EditableText path={`${path}.name`} defaultValue={name} />
                  </h4>
                  <div className="relative h-[180px] overflow-hidden rounded-lg">
                    <EditableImage
                      path={`${path}.image`}
                      defaultSrc={image}
                      alt={name}
                      fill
                      sizes="(min-width: 1200px) 330px, (min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="mt-6 border-t border-white/10 pt-4">
                  <p className="section-card-copy">
                    <EditableText path={`${path}.specification`} defaultValue={specification} multiline />
                  </p>
                </div>
              </article>
            );
          })}
        </div>
        <p className="service-section-copy mt-6">
          <EditableText
            path="finishes.selectionNote"
            defaultValue="Specify masking areas, cosmetic surfaces, and critical finished dimensions when selecting your surface finishing options."
            linkText="surface finishing options"
            linkHref="/surface-finishing"
            linkClassName="body-text-link body-text-link--dark"
          />
        </p>
        <div className="mt-10 grid items-center gap-8 border-t border-white/10 pt-10 md:grid-cols-2 lg:gap-12">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <EditableImage
              path="finishes.fabrication.factoryImage"
              defaultSrc="/sheet-metal/apexbatch-sheet-metal-secondary-operations-factory.avif"
              alt="ApexBatch sheet metal secondary operations factory"
              fill
              sizes="(min-width: 1200px) 552px, (min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <h3 className="service-subsection-title">
              <EditableText path="finishes.fabrication.heading" defaultValue="Cutting, Bending, and Further Fabrication" />
            </h3>
            <p className="service-section-copy mt-5">
              <EditableText
                path="finishes.fabrication.operations"
                defaultValue="Combine laser cutting and CNC sheet metal bending with precision machining, tapping, hardware insertion, welding, and assembly."
                linkText="CNC sheet metal bending"
                linkHref="/sheet-metal-bending"
                linkClassName="body-text-link body-text-link--dark"
              />
            </p>
            <p className="service-section-copy mt-4">
              <EditableText
                path="finishes.fabrication.integration"
                defaultValue="With our integrated sheet metal fabrication services, you can source finished components from a single manufacturing partner instead of managing multiple suppliers."
                linkText="sheet metal fabrication services"
                linkHref="/sheet-metal-fabrication"
                linkClassName="body-text-link body-text-link--dark"
              />
            </p>
            <div className="mt-6 flex justify-center md:justify-start">
              <Link href="https://app.apexbatch.com/" className="cta-primary">
                <EditableText path="finishes.fabrication.cta" defaultValue="Get a Fabrication Quote" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
