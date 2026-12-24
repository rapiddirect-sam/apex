import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { EditableImage, EditableText } from "@/components/cms";

const IMAGE_POSITIONS = [
  "col-span-2 row-span-2 md:col-span-1 md:row-span-1 lg:col-span-2 lg:row-span-2",
  "col-span-1",
  "col-span-1",
  "col-span-2 md:col-span-1 lg:col-span-2",
];

export function MachiningFacilities({
  headingPrefix,
  introduction,
  stats,
  capabilities,
  images,
  details,
  aboutHref,
  aboutLabel,
}: {
  headingPrefix: string;
  introduction: string;
  stats: { value: string; label: string }[];
  capabilities: { title: string; description: string }[];
  images: { src: string; alt: string; retiredSources?: readonly string[]; className?: string }[];
  details?: ReactNode;
  aboutHref: string;
  aboutLabel: string;
}) {
  return (
    <section className="bg-[#34312F] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <h2 className="service-section-title text-white">
          <EditableText path="facilities.capacityHeading" defaultValue={headingPrefix} />
          <span className="service-title-accent">
            <EditableText path="facilities.capacityHighlight" defaultValue="Facilities & Scalable Production Capacity" />
          </span>
        </h2>
        <p className="service-section-copy section-intro-copy--left mt-6">
          <EditableText
            path="facilities.capacityIntroduction"
            defaultValue={introduction}
            multiline
          />
        </p>

        <div className="mt-10">
          <dl className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map(({ value, label }, index) => (
              <div
                key={label}
                className="flex min-h-[104px] flex-col items-center justify-center rounded-xl border border-[#D09947]/30 bg-gradient-to-b from-white/[0.06] to-white/[0.02] px-2.5 py-3 text-center sm:px-3 lg:px-4"
              >
                <dt className="order-2 mt-2 text-xs uppercase tracking-[0.05em] text-[#A9A19A]">
                  <EditableText path={`facilities.capacityStats.${index}.label`} defaultValue={label} />
                </dt>
                <dd className="facility-stat-value order-1 whitespace-nowrap text-[20px] font-bold leading-[1.1] sm:text-[22px] lg:text-[28px]">
                  <EditableText path={`facilities.capacityStats.${index}.value`} defaultValue={value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:items-center">
          <div className="grid gap-y-6 text-left md:max-lg:grid-cols-2 md:max-lg:gap-x-8 lg:order-2">
            {capabilities.map(({ title, description }, index) => (
              <div key={title}>
                <h3 className="section-card-title">
                  <EditableText path={`facilities.productionCapabilities.${index}.title`} defaultValue={title} />
                </h3>
                <p className="service-section-copy mt-2">
                  <EditableText path={`facilities.productionCapabilities.${index}.description`} defaultValue={description} multiline />
                </p>
              </div>
            ))}
            {details}
            <Link href={aboutHref} className="body-text-link body-text-link--dark group inline-flex items-center gap-2 justify-self-start md:max-lg:col-span-2">
              <span>{aboutLabel}</span>
              <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 max-md:order-first sm:gap-4 lg:order-1">
            {images.map(({ src, alt, retiredSources, className }, index) => (
              <div
                key={src}
                className={`relative min-h-[150px] overflow-hidden rounded-xl border border-white/10 md:min-h-[220px] lg:min-h-[150px] ${IMAGE_POSITIONS[index]}`}
              >
                <EditableImage
                  path={`facilities.productionImages.${index}.src`}
                  defaultSrc={src}
                  retiredSources={retiredSources}
                  alt={alt}
                  fill
                  sizes={index === 0 || index === 3 ? "(max-width: 1024px) 100vw, 560px" : "(max-width: 1024px) 50vw, 280px"}
                  className={`object-cover transition-transform duration-500 hover:scale-105${className ? ` ${className}` : ""}`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
