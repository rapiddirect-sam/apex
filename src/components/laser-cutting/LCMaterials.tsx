"use client";

import { useState } from "react";
import Link from "next/link";
import { EditableText } from "@/components/cms";
import { MaterialGrades, MaterialPanels, MATERIAL_LABEL_STYLE } from "@/components/ui/MaterialPanels";

const MATERIALS = [
  {
    id: "aluminum",
    name: "Aluminum",
    grades: ["5052-H32/O", "5754", "5083-H111/H116", "6061-T6/T651", "1050", "1060"],
    thickness: "6 mm",
    image: "/images/materials/cnc-metals/Aluminum%20Alloy%201.webp",
    description: "Choose 5052 or 5754 for lightweight parts requiring subsequent bending, or 6061 for higher-strength flat components and precision machined features.",
  },
  {
    id: "stainless-steel",
    name: "Stainless Steel",
    grades: ["201", "301", "304", "304L", "316", "316L", "321", "430"],
    thickness: "10 mm",
    image: "/images/materials/cnc-metals/Stainless%20Steel%20Series%201.webp",
    description: "304 provides balanced mechanical performance and corrosion resistance, while 316 is better suited to more corrosive environments. For decorative or brushed panels, we plan cutting and handling around the specified visible surfaces and grain direction.",
    additionalCopy: "Oxidation control and additional edge preparation are available according to your finished part requirements.",
  },
  {
    id: "copper",
    name: "Copper",
    grades: ["T2", "C11000", "C10100", "C10200"],
    thickness: "3 mm",
    image: "/images/materials/cnc-metals/Copper%20Alloys%201.webp",
    imageAlt: "Copper and brass stock",
    description: "Suitable for busbars, conductive plates, electrical contacts, and shielding components. We select cutting parameters to manage copper's high reflectivity and thermal conductivity.",
  },
  {
    id: "carbon-steel",
    name: "Carbon Steel",
    grades: ["SPCC", "Q235", "1008", "1010", "1025"],
    thickness: "10 mm",
    image: "/images/materials/cnc-metals/Steel%201.webp",
    description: "SPCC offers a smooth surface for panels and covers, while Q235 is well suited to structural brackets and mounting plates. Both provide economical options for parts requiring welding, powder coating, or plating.",
  },
  {
    id: "galvanized-steel",
    name: "Galvanized Steel",
    grades: ["SGCC", "SECC"],
    image: "/laser-cutting/galvanized-steel-sheets.avif",
    description: "Zinc-coated steel offers economical corrosion protection for equipment covers, cabinets, and protective panels. Additional edge protection is available where required.",
  },
  {
    id: "brass",
    name: "Brass",
    grades: ["C28000", "C27200", "C36000"],
    image: "/images/materials/cnc-metals/Copper%20Alloys%201.webp",
    imageAlt: "Brass and copper stock",
    description: "Combine electrical performance with an attractive metallic appearance for terminals, decorative panels, and precision profiles.",
  },
  {
    id: "acrylic",
    name: "Acrylic",
    material: "Acrylic (PMMA)",
    image: "/images/materials/cnc-plastics/PMMA%20%28Acrylic%29%201.webp",
    description: "Acrylic offers excellent optical clarity and a clean appearance for display panels, instrument covers, protective screens, and custom decorative components. Specify your preferred color, transparency, and edge finish when requesting a quote.",
  },
  {
    id: "carbon-fiber",
    name: "Carbon Fiber",
    material: "Selected Carbon Fiber Materials",
    image: "/laser-cutting/carbon-fiber-sheets.avif",
    description: "Carbon fiber offers a high strength-to-weight ratio for lightweight panels, equipment covers, mounting plates, and specialized engineering components. We evaluate material composition, laminate thickness, and edge requirements to determine the appropriate cutting method.",
  },
];

export function LCMaterials() {
  const [activeMaterial, setActiveMaterial] = useState(MATERIALS[0].id);

  return (
    <section className="bg-[#34312F] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <h2 className="service-section-title">
          <EditableText path="materials.laserHeading" defaultValue="Laser Cutting " />
          <span className="service-title-accent">
            <EditableText path="materials.laserHighlight" defaultValue="Materials and Thicknesses" />
          </span>
        </h2>
        <p className="service-section-copy section-intro-copy--left mt-6">
          <EditableText
            path="materials.laserIntroduction"
            defaultValue="Our sheet metal laser cutting services cover common engineering metals and specialty alloys, with additional cutting options for acrylic and selected composite materials."
            multiline
          />
        </p>
        <div className="mt-10">
          <MaterialPanels
            materials={MATERIALS}
            idPrefix="laser"
            contentPath="materials.laserItems"
            groupLabel="Laser cutting materials"
            titleSuffix=" Laser Cutting"
            activeMaterial={activeMaterial}
            setActiveMaterial={setActiveMaterial}
            renderDetails={({ grades, material, thickness, description, additionalCopy }, path) => (
              <>
                {grades ? (
                  <MaterialGrades label="Common Grades" grades={grades} />
                ) : (
                  <div>
                    <p className={MATERIAL_LABEL_STYLE}>Material</p>
                    <p className="section-card-copy">
                      <EditableText path={`${path}.material`} defaultValue={material ?? ""} />
                    </p>
                  </div>
                )}
                <div>
                  <p className={MATERIAL_LABEL_STYLE}>{thickness ? "Maximum Cutting Thickness" : "Cutting Thickness"}</p>
                  <p className="section-card-copy">
                    <EditableText path={`${path}.thickness`} defaultValue={thickness ?? "On Request"} />
                  </p>
                </div>
                <p className="section-card-copy">
                  <EditableText path={`${path}.description`} defaultValue={description} multiline />
                </p>
                {additionalCopy && (
                  <p className="section-card-copy">
                    <EditableText path={`${path}.additionalCopy`} defaultValue={additionalCopy} multiline />
                  </p>
                )}
              </>
            )}
          />
        </div>
        <div className="mt-10 border-t border-white/10 pt-8 md:text-center">
          <p className="section-card-title">
            <EditableText path="materials.laserSheetSize" defaultValue="Maximum Metal Sheet Size: 3000 × 1500 mm" />
          </p>
          <p className="service-section-copy mx-auto mt-4 max-w-4xl">
            <EditableText
              path="materials.laserAdditionalAlloys"
              defaultValue="Additional alloys, including bronze and titanium, are available for project-specific assessment. Explore our material library for further material selection."
              linkText="material library"
              linkHref="/materials"
              linkClassName="body-text-link body-text-link--dark"
            />
          </p>
          <div className="mt-8 flex justify-center text-center">
            <Link href="/contact" className="cta-primary">
              <EditableText path="materials.laserContact" defaultValue="Discuss Your Material Requirements" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
