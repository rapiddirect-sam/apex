import Link from "next/link";
import { MachiningCapabilities } from "@/components/cnc/MachiningCapabilities";

const SERVICES = [
  {
    title: "CNC Turning",
    description: "Precision CNC lathe machining for cylindrical components, stepped profiles, and internal and external features.",
    specs: [
      "Shafts, sleeves, bushings and flanges",
      "Turning, facing, boring and drilling",
      "Threading, tapping and knurling",
      "Grooving, parting and tapered profiles",
    ],
    image: "/cnc-turning/cnc-turning-tool-positioned-against-a-rotating-metal-workpiece.avif",
    imageAlt: "CNC turning tool positioned against a rotating metal workpiece",
  },
  {
    title: "CNC Mill-Turn Machining",
    description: "Combined turning and milling operations reduce setups and improve feature-to-feature accuracy.",
    specs: [
      "Flats, slots and cross holes",
      "Eccentric holes and angled features",
      "Components with both rotational and milled features",
    ],
    image: "/cnc-turning/cnc-lathe-mill-turn-machining-circular-metal-component.avif",
    imageAlt: "CNC lathe mill-turn machining a circular metal component",
  },
  {
    title: "Swiss-Type CNC Turning",
    description: "Specialized machining for small-diameter and slender components requiring stable workpiece support.",
    specs: [
      "Miniature shafts and pins",
      "Precision connectors and contacts",
      "Small threaded components",
    ],
    image: "/cnc-turning/swiss-type-cnc-turning-machined-parts.webp",
    imageAlt: "Small turned shafts, pins, and threaded connectors",
  },
];

export function CMTServices() {
  return (
    <MachiningCapabilities
      heading="CNC Turning, Mill-Turn & Swiss-Type "
      headingHighlight="Machining Capabilities"
      headingPath="services.turningCapabilities"
      cards={SERVICES}
      cardsPath="services.turningProcesses"
    >
      For predominantly flat or prismatic components, explore our{" "}
      <Link href="/cnc-milling" className="body-text-link body-text-link--dark">CNC milling services</Link>
      {" or compare the "}
      <Link href="/blog/cnc-milling-vs-cnc-turning" className="body-text-link body-text-link--dark">differences between CNC milling and turning</Link>.
    </MachiningCapabilities>
  );
}
