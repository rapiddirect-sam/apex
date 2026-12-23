"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ManufacturingResourceCarousel } from "@/components/about/AboutManufacturingHub";

const QUALITY_CONTENT = {
  headingPrefix: "Quality Control for ",
  headingHighlight: "CNC Milled Parts",
  workshops: [
    {
      title: "Precision Inspection for Critical Features",
      description: "ZEISS CMMs and optical measurement systems verify critical dimensions, GD&T requirements, and multi-surface relationships to support accurate assembly.",
      image: "/cnc-milling/apexbatch-cnc-milling-precision-inspection.webp",
      imageAlt: "CMM, micrometer, and optical inspection of CNC milled parts",
      imageAlignTop: true,
    },
    {
      title: "Consistent Quality Across Production Batches",
      description: "First article inspection, scheduled 2-hour in-process quality checks, and tool and fixture verification help detect dimensional variation before it affects the wider batch.",
      image: "/cnc-milling/apexbatch-technician-reviewing-production-records-beside-a-haas-cnc-machining-center.webp",
      imageAlt: "ApexBatch technician reviewing production records beside a HAAS CNC machining center",
    },
    {
      title: "Material & Surface Finish Verification",
      description: "Material identification, surface roughness measurement, hardness testing, and coating thickness inspection help confirm compliance with your specifications.",
      image: "/cnc-milling/surface-finish-support.webp",
      imageAlt: "CNC machined parts with different surface finishes and colors",
    },
    {
      title: "Quality Documentation & Traceability",
      description: "Material certificates, FAI reports, and dimensional inspection reports are available as agreed. Our controlled production programs support 100% traceability across material, production, inspection, and shipment records.",
      image: "/cnc-milling/apexbatch-quality-inspector-recording-cnc-milling-part-quality-documentation.webp",
      imageAlt: "ApexBatch quality inspector recording CNC milling inspection results",
    },
  ],
};

export function CMMQuality() {
  return (
    <ManufacturingResourceCarousel
      content={QUALITY_CONTENT}
      contentPath="millingQuality"
      itemLabel="quality card"
      fitContent
      footer={(
        <div className="mt-8 flex justify-center text-center">
          <Link href="/quality" className="body-text-link body-text-link--dark group inline-flex items-center gap-2">
            <span>Explore Our Quality Assurance Capabilities</span>
            <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      )}
    />
  );
}
