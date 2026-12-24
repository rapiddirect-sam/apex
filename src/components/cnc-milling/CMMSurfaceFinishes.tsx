import { MACHINING_FINISH_IMAGES, MachiningSurfaceFinishes } from "@/components/cnc/MachiningSurfaceFinishes";

const IMAGE_BASE = "https://apex-batch-images.s3.us-east-1.amazonaws.com/services/cnc-machining/6-finishing-services-";

const FINISHES = [
  {
    id: "anodizing", name: "Anodizing", image: MACHINING_FINISH_IMAGES.anodizing,
    details: [
      ["Compatible Materials", "Aluminum, titanium"],
      ["Surface Roughness", "Ra 1.0–1.6 μm after pretreatment"],
      ["Finish", "Natural, colored, matte or glossy"],
    ],
    description: "Provides a protective oxide layer with decorative color options.",
  },
  {
    id: "hard-coat", name: "Hard Coat Anodizing", image: MACHINING_FINISH_IMAGES.hardCoat,
    details: [
      ["Compatible Materials", "Aluminum"],
      ["Surface Roughness", "Ra 0.8–1.6 μm"],
      ["Coating Thickness", "20–60 μm"],
    ],
    description: "Enhances surface hardness and wear resistance.",
  },
  {
    id: "blasting", name: "Sand / Bead Blasting", image: "/cnc-milling/cnc-milling-bead-blasting.webp",
    retiredSources: [`${IMAGE_BASE}Bead-Blasting.webp`],
    details: [
      ["Compatible Materials", "Metals, selected plastics"],
      ["Surface Roughness", "Ra 1.6–6.3 μm"],
      ["Finish", "Uniform matte or satin"],
    ],
    description: "Reduces visible machining marks and prepares surfaces for subsequent finishing.",
  },
  {
    id: "passivation", name: "Passivation", image: `${IMAGE_BASE}laser-passivation.webp`,
    details: [
      ["Compatible Materials", "Stainless steel"],
      ["Finish", "Minimal visible change"],
    ],
    description: "Removes free iron contamination to support corrosion resistance.",
  },
  {
    id: "electroplating", name: "Electroplating", image: MACHINING_FINISH_IMAGES.electroplating, imageAlt: "Nickel-plated metal part",
    details: [
      ["Compatible Materials", "Steel, aluminum, brass and other compatible metals"],
      ["Coating Options", "Nickel, chrome, zinc"],
      ["Finish", "Matte, satin or glossy"],
    ],
    description: "Improves surface protection, wear resistance, and decorative appearance.",
  },
  {
    id: "powder-coating", name: "Powder Coating", image: `${IMAGE_BASE}powder-coating.webp`,
    details: [
      ["Compatible Materials", "Aluminum, steel and other compatible metals"],
      ["Finish", "Matte, satin, glossy or textured"],
    ],
    description: "Provides durable surface protection with customizable colors.",
  },
];

const ADDITIONAL_ROWS = [
  ["As Machined", "Metals, plastics", "1.6–3.2 for suitable metal parts", "Original machining texture"],
  ["Polishing", "Metals, selected plastics", "0.1–0.8", "Smooth or mirror-like finish"],
  ["Tumbling", "Small metal parts", "0.8–1.6", "Deburring and edge smoothing"],
  ["Electropolishing", "Stainless steel, selected aluminum alloys", "0.2–0.8", "Smooth, bright surface"],
  ["Chemical Conversion Coating (Alodine)", "Aluminum", "—", "Corrosion protection and electrical conductivity"],
  ["Brushing", "Metals", "0.8–1.6", "Directional surface texture"],
  ["Black Oxide", "Steel", "—", "Dark finish and corrosion protection with sealing"],
  ["Heat Treatment", "Steel, aluminum", "—", "Hardening, tempering or aging"],
  ["Painting", "Compatible metals, plastics", "—", "Decorative and protective coating"],
  ["PVD Coating", "Compatible metals", "—", "Wear resistance and functional or decorative finishes"],
];

export function CMMSurfaceFinishes() {
  return (
    <MachiningSurfaceFinishes
      process="milling"
      partLabel="Milled Parts"
      introduction="Select surface finishes to meet your protection, wear resistance, appearance, and functional requirements."
      finishes={FINISHES}
      additionalHeading="Additional Surface Finishing & Post-Processing Options"
      additionalRows={ADDITIONAL_ROWS}
      referenceNote="Surface roughness and coating thickness values are references. Standard as-machined surface roughness is Ra 3.2 μm for metals and Ra 3.2–6.4 μm for plastics unless otherwise specified."
    />
  );
}
