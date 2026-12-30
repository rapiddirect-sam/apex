"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion } from "@/components/ui/StaticMotion";
import { cn } from "@/lib/utils";
import { EditableText } from "@/components/cms";

interface ServiceFaqProps {
  heading: string;
  headingHighlight?: string;
  headingPath: string;
  headingHighlightPath: string;
  idPrefix: string;
  itemsPath: string;
  className?: string;
  items: {
    id: string;
    question: string;
    answer: string;
    linkedSentence?: { text: string; anchor: string; href: string };
  }[];
}

export function ServiceFaq({ heading, headingHighlight = "FAQs", headingPath, headingHighlightPath, idPrefix, itemsPath, items, className }: ServiceFaqProps) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.linkedSentence ? `${item.answer} ${item.linkedSentence.text}` : item.answer },
    })),
  };

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className={cn("relative overflow-hidden bg-[#34312F] py-20 lg:py-28", className)}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <div className="mx-auto grid max-w-[1200px] gap-10 px-6 lg:grid-cols-[minmax(280px,34fr)_minmax(0,66fr)] lg:gap-16">
        <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="service-section-title text-white">
            <EditableText path={headingPath} defaultValue={heading} />
            <span className="service-title-accent">
              <EditableText path={headingHighlightPath} defaultValue={headingHighlight} />
            </span>
          </h2>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-3">
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            const answerId = `${idPrefix}-faq-answer-${index}`;
            const buttonId = `${idPrefix}-faq-button-${index}`;
            const contentPath = `${itemsPath}.${item.id}`;

            return (
              <article key={item.question} className={cn("overflow-hidden rounded-xl transition-colors duration-200", isOpen ? "bg-[#D09947]/30" : "bg-[#2A2A2A] hover:bg-[#D09947]/30")}>
                <h3>
                  <button id={buttonId} type="button" aria-expanded={isOpen} aria-controls={answerId} onClick={() => setOpenIndex(isOpen ? null : index)} className="group flex min-h-[72px] w-full items-center gap-4 px-5 py-5 text-left sm:px-6">
                    <span className="flex-1 text-[15px] font-medium leading-snug text-white sm:text-base md:text-[17px]">
                      <EditableText path={`${contentPath}.question`} defaultValue={item.question} />
                    </span>
                    <span className="shrink-0 pl-2 text-[#D09947] sm:pl-4">
                      <ChevronDown className={cn("h-5 w-5 transition-transform duration-300", isOpen && "rotate-180")} aria-hidden="true" />
                    </span>
                  </button>
                </h3>
                <div id={answerId} role="region" aria-labelledby={buttonId} aria-hidden={!isOpen} inert={!isOpen} className={cn("grid transition-[grid-template-rows,opacity] duration-300 ease-out", isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                  <div className="overflow-hidden">
                    <p className="whitespace-pre-line px-5 pb-7 text-[15px] leading-[1.7] text-white sm:px-6 sm:pr-16">
                      <EditableText
                        path={`${contentPath}.answer`}
                        defaultValue={item.answer}
                        multiline
                      />
                      {item.linkedSentence && (
                        <>
                          {" "}
                          <EditableText
                            path={`${contentPath}.linkedSentence`}
                            defaultValue={item.linkedSentence.text}
                            linkText={item.linkedSentence.anchor}
                            linkHref={item.linkedSentence.href}
                            linkClassName="body-text-link body-text-link--dark"
                          />
                        </>
                      )}
                    </p>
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
