import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ManufacturingResourceCarousel } from "@/components/about/ManufacturingResourceCarousel";

const QUALITY_CONTENT = {
  headingPrefix: "Quality Control for ",
  headingHighlight: "Reliable Fits & Rotational Accuracy",
  workshops: [
    {
      title: "Material & First Article Verification",
      description: "Verify incoming materials and initial machining results against approved specifications before batch production.",
      image: "/quality/incoming-aluminum-round-bar-stock.avif",
      imageAlt: "Incoming aluminum round bar stock prepared for material inspection",
    },
    {
      title: "In-Process Quality Control",
      description: "Monitor dimensional variation, tool wear, and workholding stability through scheduled inspections based on the agreed control plan.",
      image: "/cnc-turning/cnc-turning-in-process-inspection-with-a-dial-caliper.webp",
      imageAlt: "A technician checks a CNC turned part with a dial caliper during production",
    },
    {
      title: "Precision Inspection for Critical Features",
      description: "ZEISS CMMs, optical measurement systems, micrometers, thread gauges, bore gauges, and surface roughness testers support dimensional and geometric verification.",
      image: "/cnc-turning/zeiss-cmm-precision-inspecting-machined-cnc-component.avif",
      imageAlt: "ZEISS coordinate measuring machine inspecting a machined CNC component",
    },
    {
      title: "Quality Documentation & Traceability",
      description: "Available documentation includes material certificates, first article inspection reports, dimensional inspection reports, and applicable batch traceability records.",
      image: "/cnc-turning/precision-cnc-turned-parts-in-digital-micrometer-inspection.webp",
      imageAlt: "Digital micrometer measuring a CNC turned part beside its drawing",
    },
  ],
};

export function CMTQualityControl() {
  return (
    <ManufacturingResourceCarousel
      content={QUALITY_CONTENT}
      contentPath="turningQuality"
      itemLabel="quality card"
      fitContent
      cardSize="standard"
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
