import type { MachiningMaterial } from "@/components/cnc/MachiningMaterials";

const METAL_IMAGES = "/images/materials/cnc-metals";
const PLASTIC_IMAGES = "/images/materials/cnc-plastics";

export const TURNING_MATERIALS: Record<"metal" | "plastic", MachiningMaterial[]> = {
  metal: [
    {
      id: "aluminum", name: "Aluminum", grades: ["6061-T6", "7075"],
      properties: "Lightweight, good machinability", applications: "Shafts, sleeves, connectors",
      image: `${METAL_IMAGES}/Aluminum%20Alloy%201.webp`,
    },
    {
      id: "carbon-alloy-steel", name: "Carbon & Alloy Steel", grades: ["1045", "4140"],
      properties: "Strength, wear resistance in suitable conditions", applications: "Drive shafts, flanges",
      image: `${METAL_IMAGES}/Steel%201.webp`, imageAlt: "Steel stock",
    },
    {
      id: "free-machining-steel", name: "Free-Machining Steel", grades: ["1215", "12L14"],
      properties: "Good chip control, excellent machinability", applications: "Fasteners, small shafts",
      image: "/cnc-turning/free-machining-steel-1215-12l14.avif",
      imageAlt: "Free-machining steel stock for CNC turning",
    },
    {
      id: "stainless-steel", name: "Stainless Steel", grades: ["303", "304", "316"],
      properties: "Corrosion resistance, durability", applications: "Fittings, valves, equipment components",
      image: `${METAL_IMAGES}/Stainless%20Steel%20Series%201.webp`,
    },
    {
      id: "copper", name: "Copper", grades: ["C11000"],
      properties: "High electrical and thermal conductivity", applications: "Electrodes, electrical contacts",
      image: `${METAL_IMAGES}/Copper%20Alloys%201.webp`, imageAlt: "Copper and brass stock",
    },
    {
      id: "brass", name: "Brass", grades: ["C36000", "C3604"],
      properties: "Excellent machinability, attractive finish", applications: "Valve stems, threaded connectors",
      image: `${METAL_IMAGES}/Copper%20Alloys%201.webp`, imageAlt: "Copper and brass stock",
    },
    {
      id: "bronze", name: "Bronze", grades: ["C93200"],
      properties: "Wear resistance, favorable sliding properties", applications: "Bearings, bushings",
      image: "/cnc-milling/bronze-raw-material.webp",
    },
    {
      id: "titanium", name: "Titanium", grades: ["TA1", "TA2", "TC4"],
      properties: "Corrosion resistance, high strength-to-weight ratio in alloy grades",
      applications: "Aerospace and medical components",
      image: `${METAL_IMAGES}/Titanium%20Alloy%201.webp`,
    },
    {
      id: "magnesium", name: "Magnesium", grades: ["AZ31B"],
      properties: "Very low density", applications: "Lightweight mechanical components",
      image: `${METAL_IMAGES}/Magnesium%20Alloy%201.webp`,
    },
  ],
  plastic: [
    {
      id: "abs", name: "ABS", grades: ["Black", "white", "natural"],
      properties: "Economical, machinable", applications: "Prototypes, cylindrical housings",
      image: `${PLASTIC_IMAGES}/ABS%20Series%20Plastics%201.webp`,
    },
    {
      id: "pc", name: "PC / Polycarbonate", grades: ["Clear", "colored"],
      properties: "Toughness, impact resistance", applications: "Protective caps, transparent components",
      image: `${PLASTIC_IMAGES}/PC%20%28Polycarbonate%29%20Series%201.webp`,
    },
    {
      id: "pmma", name: "PMMA / Acrylic", grades: ["Clear", "colored"],
      properties: "Optical clarity, polishability", applications: "Optical components",
      image: `${PLASTIC_IMAGES}/PMMA%20%28Acrylic%29%201.webp`,
    },
    {
      id: "pom", name: "POM / Acetal", grades: ["White", "black"],
      properties: "Dimensional stability, wear resistance", applications: "Bushings, gears, rollers",
      image: `${PLASTIC_IMAGES}/POM%20%28Polyoxymethylene%29%201.webp`,
    },
    {
      id: "pa", name: "PA / Nylon", grades: ["PA6", "glass-filled PA66"],
      properties: "Toughness, wear resistance", applications: "Sleeves, wear components",
      image: `${PLASTIC_IMAGES}/PA%20%28Nylon%29%20Series%201.webp`,
    },
    {
      id: "pe", name: "PE / Polyethylene", grades: ["HDPE", "UHMWPE"],
      properties: "Chemical resistance, low friction", applications: "Wear rings, rollers",
      image: `${PLASTIC_IMAGES}/PE%20%28Polyethylene%29%20Series%201.avif`,
    },
    {
      id: "pp", name: "PP / Polypropylene", grades: ["Natural", "black"],
      properties: "Low density, fatigue resistance", applications: "Fittings, caps",
      image: `${PLASTIC_IMAGES}/PP%20%28Polypropylene%29%201.webp`,
    },
    {
      id: "peek", name: "PEEK", grades: ["Natural", "black"],
      properties: "High-temperature mechanical performance", applications: "Precision bushings, equipment components",
      image: `${PLASTIC_IMAGES}/PEEK%20%28Polyether%20Ether%20Ketone%29%20Series%201.webp`,
    },
    {
      id: "ptfe", name: "PTFE", grades: ["White"],
      properties: "Low friction, chemical resistance", applications: "Seals, insulating sleeves",
      image: `${PLASTIC_IMAGES}/Fluoropolymers%201.webp`, imageAlt: "Fluoropolymer stock",
    },
    {
      id: "fr-4", name: "FR-4", grades: ["Green glass-fiber epoxy laminate"],
      properties: "Rigidity, electrical insulation", applications: "Insulating spacers",
      image: "/cnc-milling/green-fr-4-glass-epoxy-laminate-sheets.avif",
      imageAlt: "Green FR-4 glass epoxy laminate sheets in different thicknesses",
    },
    {
      id: "bakelite", name: "Bakelite", grades: ["Black", "brown phenolic laminate"],
      properties: "Electrical insulation", applications: "Electrical components, insulating rings",
      image: "/cnc-milling/brown-and-dark-phenolic-laminate-sheets.avif",
      imageAlt: "Brown and dark phenolic laminate sheets",
    },
  ],
};
