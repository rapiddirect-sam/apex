import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { EditableImage, EditableText } from "@/components/cms";

const IMAGES = [
  {
    src: "/cnc-turning/apexbatch-cnc-turning-parts.webp",
    alt: "ApexBatch CNC turned parts including sleeves, threaded shafts, and housings",
  },
  {
    src: "/cnc-turning/medical-cnc-turning-parts.webp",
    alt: "Precision turned shafts, sleeves, and threaded fittings for medical equipment",
  },
];

const APPLICATIONS = [
  {
    id: "industrialAutomation",
    title: "Industrial Automation",
    description: "Drive shafts, rollers, locating pins, and actuator components.",
    focus: "Dimensional fit and alignment",
  },
  {
    id: "robotics",
    title: "Robotics & Motion Systems",
    description: "Pivot shafts, joint pins, bearing sleeves, and coupling components.",
    focus: "Rotational accuracy and smooth movement",
  },
  {
    id: "automotive",
    title: "Automotive & New Energy",
    description: "Motor shafts, transmission components, fittings, and bushings.",
    focus: "Mechanical performance and assembly fit",
  },
  {
    id: "medical",
    title: "Medical & Precision Equipment",
    description: "Instrument fittings, precision adapters, sleeves, and device components.",
    focus: "Controlled dimensions and documented quality",
  },
  {
    id: "aerospace",
    title: "Aerospace & UAV",
    description: "Lightweight shafts, spacers, sensor housings, and threaded connectors.",
    focus: "Strength-to-weight performance",
  },
  {
    id: "electronics",
    title: "Semiconductor & Electronics",
    description: "Precision nozzles, standoffs, electrical contacts, and insulating components.",
    focus: "Small-feature accuracy",
  },
];

export function CMTParts() {
  return (
    <section className="relative overflow-hidden bg-black py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <h2 className="service-section-title text-left text-white md:text-center">
          <EditableText path="parts.turningApplicationsHeading" defaultValue="Precision CNC Turned Parts for " />
          <span className="service-title-accent">
            <EditableText path="parts.turningApplicationsHighlight" defaultValue="Industrial Applications" />
          </span>
        </h2>

        <div className="mx-auto mt-8 grid max-w-[920px] grid-cols-1 gap-6 md:grid-cols-2">
          {IMAGES.map(({ src, alt }, index) => (
            <div key={src} className="relative aspect-[3/2] min-w-0 overflow-hidden rounded-xl">
              <EditableImage
                path={`parts.turningApplicationImages.${index}`}
                defaultSrc={src}
                alt={alt}
                fill
                sizes="(min-width: 968px) 448px, (min-width: 768px) calc((100vw - 72px) / 2), calc(100vw - 48px)"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {APPLICATIONS.map(({ id, title, description, focus }) => {
            const path = `parts.turningApplications.${id}`;
            return (
              <article key={id} className="flex h-full flex-col rounded-[18px] border-2 border-[#D09947]/35 bg-[#0D0D0D] p-6 text-left">
                <h3 className="section-card-title mb-2.5">
                  <EditableText path={`${path}.title`} defaultValue={title} />
                </h3>
                <p className="section-card-copy mb-4">
                  <EditableText path={`${path}.description`} defaultValue={description} multiline />
                </p>
                <p className="section-card-copy mt-auto">
                  <strong className="font-bold text-[#EEC569]">Manufacturing Focus:</strong>{" "}
                  <EditableText path={`${path}.focus`} defaultValue={focus} />
                </p>
              </article>
            );
          })}
        </div>
        <div className="mt-8 flex justify-center">
          <Link href="https://app.apexbatch.com/" className="cta-primary group">
            <EditableText path="parts.turningApplicationsQuoteCta" defaultValue="Request a CNC Turning Quote" />
            <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
