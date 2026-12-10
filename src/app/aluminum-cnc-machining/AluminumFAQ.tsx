"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { EditableText } from "@/components/cms";
import { JsonLd } from "@/components/seo/JsonLd";
import { motion } from "@/components/ui/StaticMotion";
import { useCMS } from "@/contexts/CMSContext";
import { cn } from "@/lib/utils";

const FAQ_ITEMS = [
  {
    question: "Which aluminum alloy is best for CNC machining?",
    answer: "6061-T6 is a practical starting point for general-purpose CNC parts because it balances strength, machinability, corrosion resistance and cost. For higher-strength, lightweight components, 7075-T6 is often a better choice. For corrosion-resistant applications, consider 5052 or 5083.",
  },
  {
    question: "What tolerances can you achieve for aluminum CNC parts?",
    answer: "Our precision machining capability is ±0.01 mm on agreed critical dimensions, with special precision down to 0.003 mm for applicable features, subject to engineering review. Unspecified metal-part tolerances follow ISO 2768-m.",
  },
  {
    question: "Can you machine thin-wall aluminum parts?",
    answer: "Yes. We can machine thin-wall aluminum parts for suitable geometries. Wall height, unsupported sections, pocket depth, material and workholding are reviewed before confirming feasibility.",
  },
  {
    question: "Does anodizing affect aluminum part dimensions?",
    answer: "Yes. The oxide layer changes finished dimensions, so coating allowances and masking requirements should be defined before machining.",
  },
  {
    question: "What order quantities do you support for aluminum CNC parts?",
    answer: "We support CNC aluminum prototypes, pilot builds, low- and medium-volume orders and repeat production. There is no fixed minimum quantity across all projects; each order is evaluated against its manufacturing requirements.",
  },
  {
    question: "How quickly can I receive an aluminum CNC quotation?",
    answer: "Our target is an engineering-reviewed quotation within 24 hours after receiving complete CAD files, drawings and project specifications. Complex projects may require additional engineering review.",
  },
];

export function AluminumFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { getContentValue, isEditMode } = useCMS();
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item, index) => ({
      "@type": "Question",
      name: getContentValue(`aluminumFAQ.items.${index}.question`, item.question),
      acceptedAnswer: { "@type": "Answer", text: getContentValue(`aluminumFAQ.items.${index}.answer`, item.answer) },
    })),
  };

  return (
    <section className="relative overflow-hidden bg-[#34312F] py-20 lg:py-28">
      <JsonLd data={structuredData} />
      <div className="mx-auto grid max-w-[1200px] gap-10 px-6 lg:grid-cols-[minmax(280px,34fr)_minmax(0,66fr)] lg:gap-16">
        <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="service-section-title text-white">
            <EditableText path="aluminumFAQ.heading" defaultValue="Frequently Asked " />
            <span className="service-title-accent"><EditableText path="aluminumFAQ.headingHighlight" defaultValue="Questions" /></span>
          </h2>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-3">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = isEditMode || openIndex === index;
            const buttonId = `aluminum-faq-button-${index}`;
            const answerId = `aluminum-faq-answer-${index}`;
            return (
              <article key={item.question} className={cn("overflow-hidden rounded-xl transition-colors duration-200", isOpen ? "bg-[#D09947]/30" : "bg-[#2A2A2A] hover:bg-[#D09947]/30")}>
                <h3>
                  <button id={buttonId} type="button" aria-expanded={isOpen} aria-controls={answerId} onClick={() => setOpenIndex(openIndex === index ? null : index)} className="group flex min-h-[72px] w-full items-center gap-4 px-5 py-5 text-left sm:px-6">
                    <span className="flex-1 text-[15px] font-medium leading-snug text-white sm:text-base md:text-[17px]">
                      <EditableText path={`aluminumFAQ.items.${index}.question`} defaultValue={item.question} />
                    </span>
                    <span className="shrink-0 pl-2 text-[#D09947] sm:pl-4"><ChevronDown aria-hidden="true" className={cn("h-5 w-5 transition-transform duration-300", isOpen && "rotate-180")} /></span>
                  </button>
                </h3>
                <div id={answerId} role="region" aria-labelledby={buttonId} aria-hidden={!isOpen} className={cn("grid transition-[grid-template-rows,opacity] duration-300 ease-out", isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                  <div className="overflow-hidden">
                    <p className="px-5 pb-7 text-[15px] leading-[1.7] text-white sm:px-6 sm:pr-16"><EditableText path={`aluminumFAQ.items.${index}.answer`} defaultValue={item.answer} multiline /></p>
                  </div>
                </div>
              </article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
