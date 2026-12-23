import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function EMICaseStudyCard({
  children,
  href,
  linkLabel,
  imageFirstOnMobile = false,
}: {
  children: ReactNode;
  href: string;
  linkLabel: string;
  imageFirstOnMobile?: boolean;
}) {
  return (
    <article className="mt-12 grid items-center gap-6 rounded-xl border border-[#D09947]/25 bg-[#171717] p-5 sm:p-7 md:grid-cols-[minmax(0,360px)_minmax(0,1fr)] md:gap-10 lg:mt-16 lg:p-8">
      <div className={`relative aspect-[4/3] w-full max-w-[360px] overflow-hidden rounded-xl ${imageFirstOnMobile ? "max-md:order-first" : "order-1 md:order-none"}`}>
        <Image
          src="/case-studies/cnc-machined-metal-motorcycle-assembly-component-emi.webp"
          alt="CNC-machined motorcycle assembly component for Electric MotoStudent ISAT"
          fill
          sizes="(min-width: 450px) 360px, calc(100vw - 90px)"
          className="object-cover"
        />
      </div>
      <div className="contents md:block">
        <h3 className="service-subsection-title">CNC Machining Case Study: Electric MotoStudent ISAT</h3>
        <div className="order-2 md:mt-4">
          {children}
          <Link href={href} className="body-text-link body-text-link--dark group mt-5 inline-flex items-center gap-2">
            {linkLabel}
            <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
