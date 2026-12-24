import { MachiningMaterials } from "@/components/cnc/MachiningMaterials";
import { TURNING_MATERIALS } from "./turningMaterials";

export function CMTMaterials() {
  return (
    <MachiningMaterials
      process="turning"
      materials={TURNING_MATERIALS}
      headingPrefix="Materials for "
      headingHighlight="Metal & Plastic CNC Turning"
      aluminumHref="/aluminum-cnc-machining"
      libraryHref="/materials"
    />
  );
}
