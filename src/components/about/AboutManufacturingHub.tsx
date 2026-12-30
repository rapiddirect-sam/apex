"use client";

import { motion } from "framer-motion";
import { ManufacturingResourceCarousel } from "./ManufacturingResourceCarousel";

const DEFAULTS = {
  headingPrefix: "Manufacturing Resources for ",
  headingHighlight: "Scalable Production",
  description:
    "Customers can access CNC machining, sheet metal fabrication, injection molding and supporting processes across our self-owned facilities and qualified manufacturing network. Resources are selected based on process fit, capacity, inspection requirements and delivery priorities.",
  workshops: [
    {
      title: "CNC Milling Workshop",
      description:
        "Precision CNC milling services for complex metal and plastic components, supported by more than 350 CNC machines and machining equipment across the manufacturing network.",
      serviceLink: { text: "CNC Milling Services", href: "/cnc-milling" },
      image: "/about/apexbatch-cnc-milling-workshop.avif",
      supportingImage: "/about/apexbatch-five-axis-cnc-machines-operated.avif",
      supportingImageAlt: "ApexBatch five-axis CNC machines in operation",
      additionalSupportingImage: "/about/apexbatch-black-five-axis-cnc-machine-workshop.avif",
      additionalSupportingImageAlt: "Black five-axis CNC machine in the ApexBatch workshop",
    },
    {
      title: "Large-Format Gantry Machining Workshop",
      description:
        "Machining resources for applicable large and complex components.",
      image: "/about/apexbatch-large-format-gantry-machining-workshop.avif",
      supportingImage: "/about/apexbatch-heavy-machining-tooling-assembly-workshop.avif",
      supportingImageAlt: "ApexBatch heavy machining tooling and assembly workshop",
      additionalSupportingImage: "/about/apexbatch-vision-wide-double-column-cnc-machining-center.avif",
      additionalSupportingImageAlt: "Vision Wide double-column CNC machining center for large-part machining",
    },
    {
      title: "CNC Turning Workshop",
      description:
        "CNC turning and related machining for cylindrical and rotational parts.",
      serviceLink: { text: "CNC Turning Services", href: "/cnc-turning" },
      image: "/about/apexbatch-cnc-turning-workshop.avif",
    },
    {
      title: "Sheet Metal & Bending Workshop",
      description:
        "Laser cutting, forming and bending for sheet metal components.",
      descriptionLinks: [
        { text: "Laser cutting", href: "/laser-cutting" },
        { text: "bending", href: "/sheet-metal-bending" },
      ],
      serviceLink: { text: "Sheet Metal Fabrication Services", href: "/sheet-metal-fabrication" },
      image: "/about/apexbatch-sheet-metal-bending-workshop.avif",
      supportingImage: "/about/apexbatch-amada-cnc-press-brake-sheet-metal-bending.avif",
      supportingImageAlt: "ApexBatch AMADA CNC press brake for sheet metal bending",
    },
    {
      title: "Laser Welding Workshop",
      description:
        "Controlled welding for applicable sheet metal parts and assemblies.",
      image: "/about/apexbatch-laser-welding-workshop.avif",
    },
    {
      title: "Injection Molding Workshop",
      description:
        "Plastic injection molding using project-specific molds and materials.",
      serviceLink: { text: "Plastic Injection Molding Services", href: "/plastic-injection-molding" },
      image: "/about/apexbatch-injection-molding-workshop.avif",
      supportingImage: "/about/apexbatch-haitian-automated-injection-molding-machines.avif",
      supportingImageAlt: "ApexBatch Haitian automated injection molding machines",
    },
    {
      title: "Additive Manufacturing Workshop",
      description:
        "3D printing for design validation, engineering samples and applicable production parts.",
      image: "/about/apexbatch-3d-printing-workshop.avif",
      supportingImage: "/about/apexbatch-blt-a400-metal-3d-printing-machine.avif",
      supportingImageAlt: "ApexBatch BLT A400 metal 3D printing machine",
    },
    {
      title: "Vacuum Casting Workshop",
      description:
        "Silicone tooling and cast parts for applicable validation and low-volume requirements.",
      image: "/about/apexbatch-vacuum-casting-workshop.avif",
    },
  ],
  automation:
    "Our automation focus is applied within the manufacturing process. Where appropriate, dedicated fixtures, inspection aids and process-specific automation are used to improve repeatability, efficiency and production control.",
};

export function AboutManufacturingHub() {
  return <ManufacturingResourceCarousel content={DEFAULTS} contentPath="manufacturingResources" itemLabel="workshop" cardHeading="h4" animation={{ div: motion.div, p: motion.p }} />;
}
