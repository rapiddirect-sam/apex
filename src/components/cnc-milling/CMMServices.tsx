import Link from "next/link";
import { MachiningCapabilities } from "@/components/cnc/MachiningCapabilities";

const SERVICES = [
  {
    title: "3-Axis CNC Milling",
    description: "Cost-effective machining for accessible features and straightforward part geometries.",
    specs: ["Plates, brackets, housings and fixtures", "Large-format structural components", "Flat surfaces, pockets, slots and holes"],
    image: "/cnc-milling/3-axis-cnc-milling-machine.webp",
  },
  {
    title: "4-Axis CNC Milling",
    description: "Rotary positioning reduces manual repositioning and improves alignment between related features.",
    specs: ["Multi-sided components", "Radial hole patterns", "Angled and circumferential features"],
    image: "/cnc-milling/4-axis-cnc-milling.webp",
  },
  {
    title: "5-Axis CNC Milling",
    description: "Our 5-axis CNC milling service provides greater tool access for intricate geometries while reducing the need for multiple setups.",
    specs: ["Impellers and contoured components", "Complex lightweight structures", "Difficult-to-access machining features"],
    image: "/cnc-milling/5-axis-cnc-milling.webp",
  },
];

export function CMMServices() {
  return (
    <MachiningCapabilities
      heading="3-, 4- and 5-Axis "
      headingHighlight="CNC Milling Capabilities"
      headingPath="services.capabilities"
      cards={SERVICES}
      cardsPath="services.axisCapabilities"
      showQuoteButtons
    >
      Not sure which CNC milling service suits your part?{" "}
      <Link href="/contact" className="body-text-link body-text-link--dark">Get engineering advice</Link>
      {" or learn "}
      <Link href="/blog/what-is-cnc-milling" className="body-text-link body-text-link--dark">how CNC milling works</Link>.
    </MachiningCapabilities>
  );
}
