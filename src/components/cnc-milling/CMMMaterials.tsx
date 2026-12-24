import { MachiningMaterials } from "@/components/cnc/MachiningMaterials";
import { MILLING_MATERIALS } from "./millingMaterials";

export function CMMMaterials() {
  return (
    <MachiningMaterials
      process="milling"
      materials={MILLING_MATERIALS}
      headingPrefix="Our "
      headingHighlight="Metals & Engineering Plastics"
      headingSuffix=" for CNC Milling"
      introduction="Our metal milling services cover aluminum, stainless steel, titanium, and a wide range of other alloys. Plastic CNC milling is also available for functional prototypes, precision components, and specialized industrial applications."
      availability="Specific grades, material conditions, and stock availability are confirmed during quotation."
      aluminumHref="/aluminum-cnc-machining"
      libraryHref="/materials"
    />
  );
}
