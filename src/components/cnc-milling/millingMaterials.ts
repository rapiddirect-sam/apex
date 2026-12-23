export interface MillingMaterial {
  id: string;
  name: string;
  grades: string[];
  properties: string;
  applications: string;
  image: string;
  imageAlt?: string;
}

export const MILLING_MATERIALS: Record<"metal" | "plastic", MillingMaterial[]> = {
  metal: [
    {
      id: "aluminum", name: "Aluminum",
      grades: ["6061-T6/T651","7075-T6","5083","6082","2024","5052","6063"],
      properties: "Lightweight, machinable, good thermal conductivity",
      applications: "Housings, brackets, structural parts",
      image: "/images/materials/cnc-metals/Aluminum%20Alloy%201.webp",
    },
    {
      id: "carbon-steel", name: "Carbon Steel",
      grades: ["Q235","C45 (45#)"],
      properties: "Strength, stiffness, cost efficiency",
      applications: "Machine components, fixtures, mounting plates",
      image: "/images/materials/cnc-metals/Steel%201.webp",
      imageAlt: "Steel stock",
    },
    {
      id: "alloy-tool-steel", name: "Alloy & Tool Steel",
      grades: ["4140","4340","D2","H13"],
      properties: "Wear resistance, heat-treatable grades",
      applications: "Tooling, dies, mechanical components",
      image: "/images/materials/cnc-metals/Steel%201.webp",
      imageAlt: "Steel stock",
    },
    {
      id: "stainless-steel", name: "Stainless Steel",
      grades: ["303","304","316","316L","416","17-4 PH"],
      properties: "Corrosion resistance, durability",
      applications: "Medical equipment, food processing equipment",
      image: "/images/materials/cnc-metals/Stainless%20Steel%20Series%201.webp",
    },
    {
      id: "copper", name: "Copper",
      grades: ["C11000"],
      properties: "High electrical and thermal conductivity",
      applications: "Electrodes, heat-transfer components",
      image: "/images/materials/cnc-metals/Copper%20Alloys%201.webp",
      imageAlt: "Copper and brass stock",
    },
    {
      id: "brass", name: "Brass",
      grades: ["C36000","C3604","C2600","C28000","C37710","C37100"],
      properties: "Machinability in free-cutting grades, attractive finish",
      applications: "Fittings, connectors, valve components",
      image: "/images/materials/cnc-metals/Copper%20Alloys%201.webp",
      imageAlt: "Copper and brass stock",
    },
    {
      id: "bronze", name: "Bronze",
      grades: ["C51000","C93200","C95400","C61400","C63300"],
      properties: "Wear resistance, favorable sliding properties",
      applications: "Bushings, wear plates, bearing components",
      image: "/cnc-milling/bronze-raw-material.webp",
    },
    {
      id: "titanium", name: "Titanium",
      grades: ["TA1","TA2","TC4"],
      properties: "High strength-to-weight ratio in alloy grades, corrosion resistance",
      applications: "Aerospace and medical equipment components",
      image: "/images/materials/cnc-metals/Titanium%20Alloy%201.webp",
    },
    {
      id: "magnesium", name: "Magnesium",
      grades: ["AZ31B","AZ91D"],
      properties: "Very low density",
      applications: "UAV structures, lightweight electronic components",
      image: "/images/materials/cnc-metals/Magnesium%20Alloy%201.webp",
    },
  ],
  plastic: [
    {
      id: "abs", name: "ABS",
      grades: ["Natural","white","black","flame-retardant"],
      properties: "Economical, machinable",
      applications: "Housings, functional prototypes",
      image: "/images/materials/cnc-plastics/ABS%20Series%20Plastics%201.webp",
    },
    {
      id: "pc", name: "PC / Polycarbonate",
      grades: ["Clear","black","colored","flame-retardant"],
      properties: "Impact resistance, toughness",
      applications: "Protective covers, viewing windows",
      image: "/images/materials/cnc-plastics/PC%20%28Polycarbonate%29%20Series%201.webp",
    },
    {
      id: "pmma", name: "PMMA / Acrylic",
      grades: ["Clear","black","colored"],
      properties: "Optical clarity, polishability",
      applications: "Display covers, light guides",
      image: "/images/materials/cnc-plastics/PMMA%20%28Acrylic%29%201.webp",
    },
    {
      id: "pom", name: "POM / Acetal",
      grades: ["POM-C","POM-H","white","black"],
      properties: "Dimensional stability, low friction",
      applications: "Gears, guides, sliding parts",
      image: "/images/materials/cnc-plastics/POM%20%28Polyoxymethylene%29%201.webp",
    },
    {
      id: "pa", name: "PA / Nylon",
      grades: ["PA6","PA66","PA12","glass-filled PA66"],
      properties: "Toughness, wear resistance",
      applications: "Structural and wear components",
      image: "/images/materials/cnc-plastics/PA%20%28Nylon%29%20Series%201.webp",
    },
    {
      id: "pe", name: "PE / Polyethylene",
      grades: ["HDPE","UHMWPE"],
      properties: "Chemical resistance, low friction",
      applications: "Liners, guides, wear strips",
      image: "/images/materials/cnc-plastics/PE%20%28Polyethylene%29%20Series%201.avif",
    },
    {
      id: "pp", name: "PP / Polypropylene",
      grades: ["Natural","black","glass-filled"],
      properties: "Low weight, fatigue resistance",
      applications: "Laboratory parts, flexible components",
      image: "/images/materials/cnc-plastics/PP%20%28Polypropylene%29%201.webp",
    },
    {
      id: "peek", name: "PEEK",
      grades: ["Natural","black","glass-filled"],
      properties: "High-temperature mechanical performance",
      applications: "High-performance equipment components",
      image: "/images/materials/cnc-plastics/PEEK%20%28Polyether%20Ether%20Ketone%29%20Series%201.webp",
    },
    {
      id: "ptfe", name: "PTFE",
      grades: ["Virgin","white","glass-filled"],
      properties: "Low friction, chemical resistance",
      applications: "Seals, electrical insulation",
      image: "/images/materials/cnc-plastics/Fluoropolymers%201.webp",
      imageAlt: "Fluoropolymer stock",
    },
    {
      id: "pei", name: "PEI",
      grades: ["Natural","black","glass-filled"],
      properties: "Thermal stability, flame resistance",
      applications: "Electrical and precision equipment parts",
      image: "/images/materials/cnc-plastics/PEI%20%28Polyetherimide%29%201.webp",
    },
    {
      id: "pi", name: "PI / Polyimide",
      grades: ["Natural","black","graphite-filled"],
      properties: "High-temperature resistance",
      applications: "Semiconductor fixtures, insulating components",
      image: "/cnc-milling/pi-polyimide-raw-material.avif",
    },
    {
      id: "fr-4", name: "FR-4",
      grades: ["Glass-fiber epoxy laminate","green"],
      properties: "Electrical insulation, rigidity",
      applications: "Insulating fixtures, electronic components",
      image: "/cnc-milling/green-fr-4-glass-epoxy-laminate-sheets.avif",
      imageAlt: "Green FR-4 glass epoxy laminate sheets in different thicknesses",
    },
    {
      id: "bakelite", name: "Bakelite",
      grades: ["Phenolic laminate","black","brown"],
      properties: "Electrical insulation",
      applications: "Electrical components, assembly fixtures",
      image: "/cnc-milling/brown-and-dark-phenolic-laminate-sheets.avif",
      imageAlt: "Brown and dark phenolic laminate sheets",
    },
  ],
};
