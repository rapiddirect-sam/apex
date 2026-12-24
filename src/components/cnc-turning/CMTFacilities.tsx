import { MachiningFacilities } from "@/components/cnc/MachiningFacilities";

const STATS = [
  { value: "50,000 m²", label: "Manufacturing Footprint" },
  { value: "8", label: "Specialized Workshops" },
  { value: "350+", label: "CNC Machining Equipment" },
  { value: "650+", label: "Manufacturing, Inspection & Supporting Equipment" },
];

const CAPABILITIES = [
  {
    title: "Dedicated CNC Turning Workshop",
    description: "Specialized production resources for custom turned components and recurring manufacturing programs.",
  },
  {
    title: "Large-Part Machining Capacity",
    description: "CNC turning equipment accommodates components up to Ø800 × 1,500 mm.",
  },
  {
    title: "Flexible Production Resources",
    description: "Flexible machine allocation and production scheduling support multiple part numbers and changing order quantities.",
  },
  {
    title: "Integrated Finishing & Assembly",
    description: "Simplify sourcing by combining secondary machining, finishing, assembly, and packaging through a single manufacturing partner.",
  },
];

const IMAGES = [
  { src: "/about/apexbatch-cnc-turning-workshop.avif", alt: "ApexBatch CNC turning workshop" },
  { src: "/cnc-turning/apexbatch-technician-operating-a-cnc-turning-machine.webp", alt: "ApexBatch technician operating a CNC turning machine" },
  { src: "/cnc-turning/cnc-turning-workpiece-setup.webp", alt: "Metal workpiece secured in a CNC lathe chuck" },
  {
    src: "/cnc-turning/flexible-cnc-parts-production-and-packaging-for-delivery.webp",
    alt: "Machined components and bins of parts prepared for delivery",
    className: "lg:[object-position:50%_70%]",
  },
];

export function CMTFacilities() {
  return (
    <MachiningFacilities
      headingPrefix="CNC Turning "
      introduction="As a CNC turned parts manufacturer in Shenzhen, China, ApexBatch combines dedicated turning workshops with integrated production resources to support complex orders and ongoing supply requirements."
      stats={STATS}
      capabilities={CAPABILITIES}
      images={IMAGES}
      aboutHref="/about"
      aboutLabel="Explore Our Manufacturing Capabilities"
    />
  );
}
