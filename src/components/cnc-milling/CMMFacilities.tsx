import Link from "next/link";
import { MachiningFacilities } from "@/components/cnc/MachiningFacilities";

const STATS = [
  { value: "50,000 m²", label: "Total Manufacturing Footprint" },
  { value: "8", label: "Specialized Production Workshops" },
  { value: "350+", label: "CNC Machines" },
  { value: "650+", label: "Manufacturing, Inspection & Supporting Equipment" },
];

const CAPABILITIES = [
  { title: "CNC Milling Workshop", description: "Dedicated production resources for diverse part geometries and batch sizes." },
  { title: "Multi-Axis Machining Centers", description: "Specialized 3-, 4- and 5-axis machining equipment." },
  { title: "Large-Format Gantry Machining", description: "Dedicated equipment for oversized components." },
];

const IMAGES = [
  {
    src: "/cnc-milling/apexbatch-cnc-machining-workshop-in-shenzhen.avif",
    alt: "ApexBatch CNC machining workshop in Shenzhen",
    retiredSources: ["/cnc-milling/apexbatch-cnc-machines-workshop.webp"],
  },
  { src: "/cnc-milling/multi-axis-cnc-milling-workholding.webp", alt: "Workholding setup for a metal component in a multi-axis CNC mill" },
  { src: "/about/apexbatch-cnc-milling-workshop.avif", alt: "ApexBatch CNC Milling Workshop" },
  { src: "/about/apexbatch-large-format-gantry-machining-workshop.avif", alt: "ApexBatch Large-Format Gantry Machining Workshop" },
];

export function CMMFacilities() {
  return (
    <MachiningFacilities
      headingPrefix="CNC Milling "
      introduction="As a CNC machining manufacturer based in Shenzhen, China, ApexBatch provides the equipment and production resources to support varied machining demands and growing production requirements."
      stats={STATS}
      capabilities={CAPABILITIES}
      images={IMAGES}
      aboutHref="/about"
      aboutLabel="Explore Our Manufacturing Facilities"
      details={(
        <div>
          <h3 className="section-card-title">Integrated Machining &amp; Secondary Operations</h3>
          <p className="service-section-copy mt-2">
            Our integrated{" "}
            <Link href="/cnc-machining" className="body-text-link body-text-link--dark">CNC machining services</Link>
            {" combine milling, "}
            <Link href="/cnc-turning" className="body-text-link body-text-link--dark">turning and mill-turn machining</Link>
            , finishing, and assembly to reduce supplier handoffs.
          </p>
        </div>
      )}
    />
  );
}
