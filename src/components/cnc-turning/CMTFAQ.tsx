import { ServiceFaq } from "@/components/ui/ServiceFaq";

const FAQ_ITEMS = [
  {
    id: "turning-cost",
    question: "How much does CNC turning cost?",
    answer: "Stock diameter, material utilization, machining cycle time, tooling, and order quantity are key pricing factors. Requesting prices at different batch sizes can help identify potential unit cost savings.",
    linkedSentence: {
      text: "Learn more about CNC machining cost.",
      anchor: "CNC machining cost",
      href: "/blog/cnc-machining-cost",
    },
  },
  {
    id: "minimum-order-quantity",
    question: "Is there a minimum order quantity for CNC turning?",
    answer: "We support engineering prototypes, small batches, and recurring component orders, with quantities tailored to your project requirements.",
  },
  {
    id: "thread-specifications",
    question: "What thread specifications can you machine?",
    answer: "We support internal and external threading. Include the required metric or imperial thread designation, pitch, tolerance class, and engagement length when submitting your drawings.",
  },
  {
    id: "fit-classes",
    question: "Can you manufacture shafts and bores with specific fit classes?",
    answer: "Yes. Specify the required fit class, such as H7 for a bore and g6 for its mating shaft, or provide the corresponding dimensional tolerances.",
  },
  {
    id: "machining-both-ends",
    question: "Can you machine features at both ends of a turned part?",
    answer: "Yes. Parts requiring machining from both ends may need additional workholding or repositioning. Identify any critical dimensional relationships between the two ends so we can plan machining and inspection accordingly.",
  },
  {
    id: "shaft-center-holes",
    question: "Will long CNC turned shafts require center holes?",
    answer: "Some slender shafts benefit from tailstock support and center holes to improve machining stability. If the finished end faces must remain uninterrupted, indicate this requirement on your drawings.",
  },
];

export function CMTFAQ() {
  return (
    <ServiceFaq
      heading="CNC Turning "
      headingPath="faq.turningHeading"
      headingHighlightPath="faq.turningHeadingHighlight"
      idPrefix="cnc-turning"
      itemsPath="faq.turningQuestions"
      items={FAQ_ITEMS}
      className="sm:py-24"
    />
  );
}
