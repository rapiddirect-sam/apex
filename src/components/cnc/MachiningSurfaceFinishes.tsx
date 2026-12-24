import { ArrowRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import { EditableImage, EditableText } from "@/components/cms";
import { ServiceTable } from "@/components/ui/ServiceTable";

const FINISH_IMAGE_BASE = "https://apex-batch-images.s3.us-east-1.amazonaws.com/services/cnc-machining/6-finishing-services-";

export const MACHINING_FINISH_IMAGES = {
  anodizing: `${FINISH_IMAGE_BASE}anodizing.webp`,
  hardCoat: `${FINISH_IMAGE_BASE}Hard-Coat-Anodizing.webp`,
  electroplating: `${FINISH_IMAGE_BASE}nickel-plating.webp`,
};

interface FinishCard {
  id: string;
  name: string;
  image: string;
  imageAlt?: string;
  retiredSources?: readonly string[];
  details: string[][];
  description: string;
}

export function MachiningSurfaceFinishes({
  process,
  partLabel,
  introduction,
  finishes,
  additionalHeading,
  additionalRows,
  referenceNote,
}: {
  process: "milling" | "turning";
  partLabel: string;
  introduction: string;
  finishes: FinishCard[];
  additionalHeading: string;
  additionalRows: string[][];
  referenceNote: string;
}) {
  return (
    <section className="relative overflow-hidden bg-black py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="text-left md:text-center">
          <h2 className="service-section-title text-white">
            <span className="service-title-accent">Surface Finishes</span> for CNC {partLabel}
          </h2>
          <p className="service-section-copy section-intro-copy mt-6 max-md:text-left!">
            <EditableText
              path={`finishes.${process}Introduction`}
              defaultValue={introduction}
              multiline
            />
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:mt-[72px] lg:grid-cols-3">
          {finishes.map(({ id, name, image, imageAlt, retiredSources, details, description }) => {
            const path = `finishes.${process}Processes.${id}`;

            return (
              <article
                key={id}
                className="group flex flex-col overflow-hidden rounded-xl border-2 border-[#D09947]/35 bg-[#1A1A1A] p-6 shadow-[0_14px_36px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D09947] hover:shadow-[0_0_50px_rgba(208,153,71,0.7),0_14px_36px_rgba(0,0,0,0.45)]"
              >
                <h3 className="section-card-title mb-5"><EditableText path={`${path}.name`} defaultValue={name} /></h3>
                <div className="relative mb-6 h-[180px] overflow-hidden rounded-lg">
                  <EditableImage
                    path={`${path}.image`}
                    defaultSrc={image}
                    retiredSources={retiredSources}
                    alt={imageAlt ?? name}
                    fill
                    sizes="(min-width: 1200px) 310px, (min-width: 1024px) 29vw, (min-width: 768px) 42vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <dl className="section-card-copy mb-5 space-y-2.5">
                  {details.map(([label, value], detailIndex) => (
                    <div key={label}>
                      <dt className="inline font-bold text-[#EEC569]">{label}:</dt>{" "}
                      <dd className="inline"><EditableText path={`${path}.details.${detailIndex}`} defaultValue={value} /></dd>
                    </div>
                  ))}
                </dl>
                <p className="section-card-copy mt-auto border-t border-white/10 pt-4">
                  <EditableText path={`${path}.description`} defaultValue={description} multiline />
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-12">
          <h3 className="service-subsection-title text-white">{additionalHeading}</h3>
          <details className="group mt-4">
            <summary className="inline-flex cursor-pointer list-none items-center gap-2 rounded py-2 text-sm font-semibold text-[#EEC569] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EEC569] [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">View Additional Finishing Options</span>
              <span className="hidden group-open:inline">Hide Additional Finishing Options</span>
              <ChevronDown aria-hidden="true" className="size-4 transition-transform group-open:rotate-180" />
            </summary>
            <ServiceTable
              columns={[
                { header: "Process", width: "24%" },
                { header: "Compatible Materials", width: "25%" },
                { header: "Reference Ra (μm)", width: "18%" },
                { header: "Key Benefits", width: "33%" },
              ]}
              rows={additionalRows}
              caption={`${additionalHeading} for CNC ${partLabel.toLowerCase()}`}
              variant="standard"
              headerCase="uppercase"
              className="mt-4"
            />
          </details>
          <p className="section-support-copy mt-5">
            <EditableText
              path={`finishes.${process}ReferenceNote`}
              defaultValue={referenceNote}
              multiline
            />
          </p>
          <div className="mt-6 flex justify-center">
            <Link href="/surface-finishing" className="body-text-link body-text-link--dark group inline-flex items-center gap-2">
              <span>Explore All Surface Finishing Services</span>
              <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
