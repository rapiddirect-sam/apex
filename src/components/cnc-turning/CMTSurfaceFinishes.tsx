import { MACHINING_FINISH_IMAGES, MachiningSurfaceFinishes } from "@/components/cnc/MachiningSurfaceFinishes";

const TURNING_FINISH_IMAGE_BASE = "https://apex-batch-images.s3.us-east-1.amazonaws.com/cms/cnc-turning/";

const FINISHES = [
  {
    id: "as-machined", name: "As Machined", image: `${TURNING_FINISH_IMAGE_BASE}as-machined-2.jpg`,
    details: [
      ["Compatible Materials", "Metals, plastics"],
      ["Reference Surface Roughness", "Ra 1.6–3.2 μm for suitable metal parts"],
      ["Finish", "Original machining texture"],
    ],
    description: "An economical option for functional components without additional surface treatment.",
  },
  {
    id: "anodizing", name: "Anodizing", image: MACHINING_FINISH_IMAGES.anodizing,
    details: [
      ["Compatible Materials", "Aluminum, titanium"],
      ["Reference Surface Roughness", "Ra 1.0–1.6 μm after pretreatment"],
      ["Finish", "Natural or colored"],
    ],
    description: "Provides surface protection and material-specific color options.",
  },
  {
    id: "hard-coat", name: "Hard Coat Anodizing", image: MACHINING_FINISH_IMAGES.hardCoat,
    details: [
      ["Compatible Materials", "Aluminum"],
      ["Reference Surface Roughness", "Ra 0.8–1.6 μm"],
      ["Coating Thickness", "20–60 μm"],
    ],
    description: "Improves wear resistance for aluminum sleeves and sliding components.",
  },
  {
    id: "polishing", name: "Polishing", image: `${TURNING_FINISH_IMAGE_BASE}polishing-2.jpg`,
    details: [
      ["Compatible Materials", "Metals, selected plastics"],
      ["Reference Surface Roughness", "Ra 0.1–0.8 μm"],
      ["Finish", "Smooth or glossy"],
    ],
    description: "Reduces surface irregularities through mechanical or chemical polishing.",
  },
  {
    id: "electroplating", name: "Electroplating",
    image: MACHINING_FINISH_IMAGES.electroplating, imageAlt: "Nickel-plated metal part",
    details: [
      ["Compatible Materials", "Steel, copper alloys, selected aluminum alloys"],
      ["Coating Options", "Nickel, chrome, zinc"],
      ["Finish", "Matte, satin or glossy"],
    ],
    description: "Provides corrosion protection, wear performance, or decorative finishes.",
  },
  {
    id: "tumbling", name: "Tumbling", image: `${TURNING_FINISH_IMAGE_BASE}tumbling-2.jpg`,
    details: [
      ["Compatible Materials", "Small metal parts"],
      ["Reference Surface Roughness", "Ra 0.8–1.6 μm"],
      ["Finish", "Deburred, smooth edges"],
    ],
    description: "Efficient deburring and edge finishing for batches of small turned components.",
  },
];

const ADDITIONAL_ROWS = [
  ["Sand / Bead Blasting", "Metals, selected plastics", "1.6–6.3", "Uniform matte finish"],
  ["Electropolishing", "Stainless steel, selected aluminum alloys", "0.2–0.8", "Smooth, bright surface"],
  ["Chemical Conversion Coating (Alodine)", "Aluminum", "—", "Corrosion protection, electrical conductivity"],
  ["Brushing", "Metals", "0.8–1.6", "Directional surface texture"],
  ["Powder Coating", "Metals", "—", "Protective coating, customizable colors"],
  ["Black Oxide", "Steel", "—", "Dark finish, corrosion protection with sealing"],
];

export function CMTSurfaceFinishes() {
  return (
    <MachiningSurfaceFinishes
      process="turning"
      partLabel="Turned Parts"
      introduction="Select finishes for wear resistance, corrosion protection, and controlled surface conditions on mating and sealing surfaces."
      finishes={FINISHES}
      additionalHeading="Additional Surface Finishing Options"
      additionalRows={ADDITIONAL_ROWS}
      referenceNote="Surface roughness and coating thickness are reference values. Specify critical diameters and threads that must meet drawing tolerances after finishing."
    />
  );
}
