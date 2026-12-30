import { EditableText } from "@/components/cms";
import { SheetMetalPartGallery } from "@/components/sheet-metal/SheetMetalPartGallery";

const PART_TYPES = [
  {
    id: "flat",
    title: "Precision Flat Parts",
    description: "Shims, spacers, retaining plates, and components with detailed profiles and closely spaced features.",
  },
  {
    id: "panels",
    title: "Panels with Complex Cutouts",
    description: "Control panels, ventilation grilles, and equipment covers with customized openings and fine cutting patterns.",
  },
  {
    id: "mounting",
    title: "Mounting Plates and Bracket Blanks",
    description: "Precision-cut mounting interfaces, base plates, and blanks for subsequent forming or hardware installation.",
  },
  {
    id: "electrical",
    title: "Electrical and Conductive Components",
    description: "Copper busbar blanks, electrical terminals, and brass components with drawing-defined profiles.",
  },
];

const PART_EXAMPLES = [
  {
    src: "/laser-cutting/sheet-metal-ventilation-panel-with-hexagonal-perforations.webp",
    alt: "Sheet metal ventilation panel with hexagonal perforations",
  },
  {
    src: "/laser-cutting/laser-cut-and-bent-metal-mounting-frame.webp",
    alt: "Laser-cut and bent metal mounting frame",
  },
  {
    src: "/sheet-metal/precision-sheet-metal-bracket-with-pem-hardware.webp",
    alt: "Precision sheet metal bracket with formed tabs, cutouts, and PEM hardware",
  },
  {
    src: "/laser-cutting/custom-laser-cut-control-panel-with-complex-mounting-holes-and-cutouts.webp",
    alt: "Custom laser-cut control panel with complex mounting holes and cutouts",
  },
  {
    src: "/laser-cutting/precision-laser-cut-metal-disc-with-fine-perforations.webp",
    alt: "Precision laser-cut metal disc with fine perforations",
  },
];

export function LCParts() {
  return (
    <section className="bg-black py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <h2 className="service-section-title text-left text-white md:text-center">
          <EditableText path="parts.examplesHeading" defaultValue="Examples of " />
          <span className="service-title-accent">
            <EditableText path="parts.examplesHighlight" defaultValue="Custom Laser Cut Sheet Metal Parts" />
          </span>
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PART_TYPES.map(({ id, title, description }) => (
            <article key={id} className="border border-white/10 bg-[#1A1918] p-6">
              <h3 className="section-card-title">
                <EditableText path={`parts.types.${id}.title`} defaultValue={title} />
              </h3>
              <p className="section-card-copy mt-3">
                <EditableText path={`parts.types.${id}.description`} defaultValue={description} multiline />
              </p>
            </article>
          ))}
        </div>
        <div className="mt-10 border-t border-white/10 pt-8">
          <SheetMetalPartGallery examples={PART_EXAMPLES} />
        </div>
      </div>
    </section>
  );
}
