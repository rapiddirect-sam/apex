"use client";

import { ServiceFaq } from "@/components/ui/ServiceFaq";

const FAQ_ITEMS = [
  {
    id: "milling-cost",
    question: "How much does CNC milling cost?",
    answer: "CNC milling costs are influenced by material, stock size, machining time, setup complexity, tolerances, surface finishing, and order quantity. If your quantities are flexible, request pricing at different batch sizes to evaluate potential unit cost savings.",
  },
  {
    id: "quote-and-lead-time",
    question: "How quickly can I get a quote and receive my CNC milled parts?",
    answer: "We aim to respond to complete RFQs within 24 hours. Selected CNC machining projects can be completed in as little as 1–5 business days. Your manufacturing schedule will be confirmed during quotation.",
  },
  {
    id: "machining-axis-selection",
    question: "Do I need to specify 3-, 4-, or 5-axis machining when requesting a quote?",
    answer: "No. Simply provide your part design and functional requirements. Our engineers will assess tool accessibility, setup requirements, and critical features to recommend a cost-efficient machining approach.",
  },
  {
    id: "sharp-internal-corners",
    question: "Can you machine internal corners with sharp edges?",
    answer: "Rotating cutting tools naturally leave a radius at internal corners. If your design requires sharp mating corners, we can evaluate corner reliefs, alternative machining strategies, or secondary processes to accommodate your assembly requirements.",
  },
  {
    id: "critical-fits-after-finishing",
    question: "Can you maintain critical fits after surface finishing?",
    answer: "Yes, where technically feasible. Specify whether critical dimensions apply before or after finishing so our engineers can account for coating thickness, masking requirements, and final dimensional inspection.",
  },
  {
    id: "large-part-flatness-and-position",
    question: "Can you maintain tight flatness or positional tolerances across large CNC milled parts?",
    answer: "Large-part accuracy is influenced by material condition, stock removal, workholding, and machining sequence. Provide your datum references and geometric tolerance requirements so we can assess feasibility and establish an appropriate machining and inspection strategy.",
  },
];

export function CMMFAQ() {
  return (
    <ServiceFaq
      heading="CNC Milling "
      headingPath="faq.millingHeading"
      headingHighlightPath="faq.millingHeadingHighlight"
      idPrefix="cnc-milling"
      itemsPath="faq.millingQuestions"
      items={FAQ_ITEMS}
    />
  );
}
