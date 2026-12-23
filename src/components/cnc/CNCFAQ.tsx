"use client";

import { ServiceFaq } from "@/components/ui/ServiceFaq";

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
    linkedSentence: {
      text: "Rapid CNC prototyping is available for suitable part geometries, materials, tolerances, and quantities.",
      anchor: "CNC prototyping",
      href: "/blog/rapid-cnc-prototyping",
    },
  },
];

export function CNCFAQ() {
  return (
    <ServiceFaq
      heading="CNC Machining "
      headingPath="faq.heading"
      headingHighlightPath="faq.headingHighlight"
      idPrefix="cnc-machining"
      itemsPath="faq.machiningQuestions"
      items={FAQ_ITEMS}
    />
  );
}
