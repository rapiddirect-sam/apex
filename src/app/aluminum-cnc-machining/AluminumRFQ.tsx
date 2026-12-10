"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EditableText } from "@/components/cms";

const RFQ_INFORMATION = [
  ["CAD Files and Drawings", "3D CAD files such as STEP or STP, plus dimensioned 2D drawings"],
  ["Material and Temper", "For example, 6061-T6, 7075-T6 or 5052-H32"],
  ["Order Quantity", "Prototype or batch quantity and expected repeat volume"],
  ["Critical Dimensions", "Tolerances, datums, GD&T and assembly requirements"],
  ["Surface Finish", "Anodizing type, colour, masking and cosmetic requirements"],
  ["Inspection Requirements", "FAI, dimensional reports and material documentation"],
  ["Target Delivery Date", "Required production or delivery schedule"],
];

export function AluminumRFQ() {
  return (
    <section className="bg-black py-20 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-[1200px] items-center gap-8 px-6 md:grid-cols-[minmax(0,40fr)_minmax(0,60fr)] md:gap-10 lg:gap-12">
        <div className="contents min-w-0 md:order-1 md:block">
          <div>
            <h2 className="service-section-title">
              <EditableText path="aluminumRFQ.headingPrefix" defaultValue="What to Include in Your " />
              <span className="service-title-accent">
                <EditableText path="aluminumRFQ.headingHighlight" defaultValue="Aluminum CNC RFQ" />
              </span>
            </h2>
            <p className="service-section-copy mt-6">
              <EditableText path="aluminumRFQ.description" defaultValue="Send us your drawings and project specifications for an aluminum CNC machining quote. We aim to provide an engineering-reviewed quotation within 24 hours of receiving complete project information." multiline />
            </p>
          </div>

          <div className="order-2 md:order-none md:mt-6">
            <p className="service-section-copy">
              <EditableText path="aluminumRFQ.assistance" defaultValue="Not sure which alloy or machining route to specify? Include the intended application and our engineering team can help assess your requirements." multiline />
            </p>
            <Link href="https://app.apexbatch.com/" rel="nofollow" className="cta-primary group mt-6">
              <EditableText path="aluminumRFQ.cta" defaultValue="Upload Your RFQ" />
              <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <p className="section-tail-copy mt-6">
              <EditableText path="aluminumRFQ.guideIntro" defaultValue="For more information about production quantities, see our " />
              <Link href="/blog/low-volume-cnc-machining" className="body-text-link body-text-link--dark">
                <EditableText path="aluminumRFQ.guideLabel" defaultValue="low-volume CNC machining guide" />
              </Link>.
            </p>
          </div>
        </div>

        <dl className="order-1 min-w-0 divide-y divide-white/10 rounded-xl bg-[#171717] px-5 md:order-2 lg:px-7">
          {RFQ_INFORMATION.map(([title, description], index) => (
            <div key={title} className="py-5">
              <dt className="text-[15px] font-semibold leading-relaxed text-white">
                <EditableText path={`aluminumRFQ.items.${index}.title`} defaultValue={title} />
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-[#C5C6C9]">
                <EditableText path={`aluminumRFQ.items.${index}.description`} defaultValue={description} multiline />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
