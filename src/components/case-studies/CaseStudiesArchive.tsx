import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const caseStudies = [
  {
    href: "/case-studies/cnc-machining-for-electric-motostudent-isat",
    category: "CNC Machining",
    title: "High-Mix, Low-Volume CNC Machining for Electric MotoStudent ISAT",
    image: "/case-studies/cnc-machined-metal-motorcycle-assembly-component-emi.webp",
    imageAlt: "CNC-machined metal motorcycle assembly component for Electric MotoStudent ISAT",
  },
];

export function CaseStudiesArchive() {
  return (
    <section className="bg-[#F7F7F5] pb-16 pt-10 sm:pb-20 sm:pt-12 lg:pb-24 lg:pt-14">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {caseStudies.map((caseStudy) => (
            <Link
              key={caseStudy.href}
              href={caseStudy.href}
              className="group w-full max-w-[420px] justify-self-center overflow-hidden rounded-xl border border-black/10 bg-white shadow-[0_10px_28px_rgba(28,24,18,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(28,24,18,0.14)] md:justify-self-start"
            >
              <div className="relative aspect-video overflow-hidden bg-[#E8E5DF]">
                <Image
                  src={caseStudy.image}
                  alt={caseStudy.imageAlt}
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col p-5 sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.13em] text-[#9A671B]">
                  {caseStudy.category}
                </p>
                <h3 className="mt-3 text-lg font-bold leading-snug text-[#1A1A1A] sm:text-xl">
                  {caseStudy.title}
                </h3>
                <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-[#9A671B]">
                  Read Case Study
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
