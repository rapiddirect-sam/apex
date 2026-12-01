import Image from "next/image";
import { Calendar, Clock } from "lucide-react";

type CaseStudyDetailHeroProps = {
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix: string;
  description?: string;
  publishedLabel: string;
  readTime: string;
  imageSrc: string;
  imageAlt: string;
  logoSrc?: string;
  logoAlt?: string;
};

export function CaseStudyDetailHero({
  titlePrefix,
  titleHighlight,
  titleSuffix,
  description,
  publishedLabel,
  readTime,
  imageSrc,
  imageAlt,
  logoSrc,
  logoAlt,
}: CaseStudyDetailHeroProps) {
  return (
    <section className="bg-black pb-10 pt-[124px]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <h1
              style={{
                fontSize: "clamp(26px, 3.5vw, 36px)",
                fontWeight: 700,
                lineHeight: 1.2,
                marginBottom: "20px",
              }}
            >
              <span className="text-white">{titlePrefix} </span>
              <span className="text-[#EEC569]">{titleHighlight}</span>
              <span className="text-white"> {titleSuffix}</span>
            </h1>
            {description ? (
              <p className="max-w-xl text-base leading-relaxed text-white/80">
                {description}
              </p>
            ) : null}
            <div className={`${description ? "mt-6" : "mt-0"} flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[#333] pt-4 text-sm text-[#D09947]`}>
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={14} aria-hidden="true" />
                {publishedLabel}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={14} aria-hidden="true" />
                {readTime}
              </span>
            </div>
          </div>

          <div className="relative w-full overflow-visible md:max-w-[460px] md:-translate-x-4 md:justify-self-end">
            <div className="relative aspect-[3/2] overflow-hidden rounded-xl">
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                priority
                sizes="(max-width: 767px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            {logoSrc ? (
              <div className="absolute -bottom-5 -right-1 z-10 w-[104px] overflow-hidden rounded-lg bg-[#F5F4F0] p-1.5 shadow-[0_8px_20px_rgba(0,0,0,0.28)] sm:-bottom-7 sm:-right-3 sm:w-[140px] sm:p-2">
                <Image
                  src={logoSrc}
                  alt={logoAlt ?? "Customer logo"}
                  width={582}
                  height={336}
                  className="h-auto w-full"
                />
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
