"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion } from "@/components/ui/StaticMotion";
import { cn } from "@/lib/utils";
import { EditableText } from "@/components/cms";

const FAQ_ITEMS = [
  {
    id: "cad-model-quote",
    question: "Can I get a CNC machining quote with only a 3D CAD model?",
    answer: "Yes, you can send us your 3D CAD model to get started. If you don’t have a 2D drawing yet, just let us know if any features need a specific fit, thread, tolerance, or cosmetic finish. We’ll review your model and let you know if we need anything else to finalize your quote.",
  },
  {
    id: "machining-size-limit",
    question: "Can you CNC machine my part if it’s close to your milling or turning size limit?",
    answer: "It may be possible. Send us your part dimensions and show us which surfaces or features need machining. We’ll check whether there’s enough room to hold the part securely and reach those features with the cutting tools.",
  },
  {
    id: "prototyping-and-production",
    question: "Do you provide CNC prototyping and production machining?",
    answer: "Yes. Our CNC prototyping services support functional samples and design validation, while production CNC machining accommodates approved components and recurring orders.",
    linkedSentence: "Rapid CNC prototyping is available for suitable part geometries, materials, tolerances, and quantities.",
  },
];

const FAQ_STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.linkedSentence ? `${item.answer} ${item.linkedSentence}` : item.answer },
  })),
};

export function CNCFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative overflow-hidden bg-[#34312F] py-20 lg:py-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_STRUCTURED_DATA) }} />
      <div className="mx-auto grid max-w-[1200px] gap-10 px-6 lg:grid-cols-[minmax(280px,34fr)_minmax(0,66fr)] lg:gap-16">
        <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="service-section-title text-white">
            <EditableText path="faq.heading" defaultValue="CNC Machining " />
            <span className="service-title-accent">
              <EditableText path="faq.headingHighlight" defaultValue="FAQs" />
            </span>
          </h2>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-3">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            const answerId = `cnc-machining-faq-answer-${index}`;
            const buttonId = `cnc-machining-faq-button-${index}`;
            const contentPath = `faq.machiningQuestions.${item.id}`;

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
                <div id={answerId} role="region" aria-labelledby={buttonId} aria-hidden={!isOpen} className={cn("grid transition-[grid-template-rows,opacity] duration-300 ease-out", isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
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
                            defaultValue={item.linkedSentence}
                            linkText="CNC prototyping"
                            linkHref="/blog/rapid-cnc-prototyping"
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
