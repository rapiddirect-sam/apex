import { ServiceFaq } from "@/components/ui/ServiceFaq";

const FAQ_ITEMS = [
  {
    id: "mixed-batches",
    question: "Can I order different laser-cut parts in the same batch?",
    answer: "Yes. You can combine multiple part numbers and quantities in one order. Parts made from the same material and sheet thickness can be nested together for more efficient material use.",
  },
  {
    id: "prefinished-sheets",
    question: "Can you laser cut prefinished metal sheets?",
    answer: "Yes. We work with selected galvanized and brushed metal sheets. Please specify visible surfaces, grain direction, and protective film requirements so we can plan cutting and handling accordingly.",
  },
  {
    id: "precision-and-threaded-holes",
    question: "Can laser cutting produce precision-fit or threaded holes?",
    answer: "Laser cutting is suitable for many mounting and clearance holes. For precision-fit holes, secondary drilling or reaming can achieve closer dimensional control. Threaded holes require tapping or threaded hardware, depending on the design.",
  },
  {
    id: "thin-part-distortion",
    question: "How do you prevent distortion in thin laser-cut parts?",
    answer: "We manage heat input and cutting sequences to minimize distortion, particularly in thin sheets and long, narrow profiles. For parts with demanding flatness requirements, additional straightening or flattening can be considered.",
  },
  {
    id: "burr-free-edges",
    question: "Can you supply laser-cut parts with burr-free edges?",
    answer: "Yes. Deburring and edge rounding are available to remove residual burrs and sharp edges. Let us know if your parts require smooth edges for handling, precision assembly, or cosmetic applications.",
  },
];

export function LCFAQ() {
  return (
    <ServiceFaq
      heading="Frequently Asked "
      headingHighlight="Questions"
      headingPath="faq.laserHeading"
      headingHighlightPath="faq.laserHeadingHighlight"
      idPrefix="laser-cutting"
      className="sm:py-24"
      itemsPath="faq.laserQuestions"
      items={FAQ_ITEMS}
    />
  );
}
