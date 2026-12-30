import { ServiceFaq } from "@/components/ui/ServiceFaq";

const FAQ_ITEMS = [
  {
    question: "What is sheet metal fabrication?",
    answer: "Sheet metal fabrication converts flat metal sheet into custom parts through cutting, forming, joining, finishing, inspection, and delivery.",
  },
  {
    question: "What is sheet metal?",
    answer: "Sheet metal is metal supplied in flat, controlled thicknesses. Common materials include steel, stainless steel, aluminum, copper, brass, and galvanized steel. It can be cut, bent, punched, welded, finished, and assembled into custom parts.",
  },
  {
    question: "Can you support sheet metal prototypes and production orders?",
    answer: "Yes. ApexBatch supports prototype builds, low-volume batch fabrication, and repeat production programs. For repeat batch metal production, sample support can help validate material, fit, bend geometry, finish, hardware, and assembly before larger quantities are released.",
  },
  {
    question: "What materials can you fabricate?",
    answer: "Common options include aluminum, stainless steel, carbon steel, galvanized steel, copper, and brass. The suitable material depends on strength, corrosion resistance, bendability, appearance, conductivity, finish, and intended environment.",
  },
  {
    question: "What files do you need for a sheet metal fabrication quote?",
    answer: "For flat parts, submit DXF or DWG files. For bent, welded, finished, or assembly-ready parts, include a STEP file and a PDF drawing with critical dimensions, material, finish, tolerance, quantity, and inspection requirements.",
  },
  {
    question: "What affects sheet metal fabrication cost?",
    answer: "Cost is affected by material, thickness, part size, cut length, hole and feature complexity, bend quantity, welding, hardware, finish, inspection, order quantity, and packaging requirements. A DFM review can identify practical changes before production.",
  },
  {
    question: "How long does sheet metal fabrication take?",
    answer: "Lead time depends on material availability, part complexity, quantity, secondary operations, finishing, inspection, and delivery destination. Share your required delivery date with the RFQ so the production plan can be reviewed.",
  },
];

export function SMFAQ() {
  return (
    <ServiceFaq
      heading="Frequently Asked "
      headingHighlight="Questions"
      headingPath="faq.heading"
      headingHighlightPath="faq.headingHighlight"
      idPrefix="sheet-metal"
      itemsPath="faq.items"
      items={FAQ_ITEMS.map((item, index) => ({ ...item, id: String(index) }))}
    />
  );
}
