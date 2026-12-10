"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EditableText } from "@/components/cms";
import { ServiceTable } from "@/components/ui/ServiceTable";

const DESIGN_FEATURES = [
  ["Thin Walls and Deep Pockets", "Wall height, unsupported sections, pocket depth, tool reach and workholding"],
  ["Large Material Removal", "Stock allowance, machining sequence and part support to limit distortion"],
  ["Precision Holes and Mating Surfaces", "Hole positions, bearing seats, flatness, parallelism and datum relationships"],
  ["Edges and Threads", "Tool accessibility, deburring, edge breaks and thread specifications"],
];

const COST_FACTORS = [
  ["Material", "Alloy grade, temper, stock dimensions and availability"],
  ["Part Geometry", "Deep pockets, thin walls, complex profiles and tool accessibility"],
  ["Machining", "Material removal, cycle time and number of setups"],
  ["Precision and Inspection", "Tight tolerances, critical features and additional inspection"],
  ["Surface Finishing", "Anodizing, masking, coatings and cosmetic requirements"],
  ["Order Quantity", "Setup costs, fixture preparation and production efficiency"],
];

function editableRows(data: string[][], path: string) {
  return data.map((row, rowIndex) => row.map((cell, columnIndex) => (
    <EditableText key={`${rowIndex}-${columnIndex}`} path={`${path}.${rowIndex}.${columnIndex}`} defaultValue={cell} multiline />
  )));
}

export function AluminumDesignCost() {
  return (
    <section className="bg-[#34312F] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <h2 className="service-section-title md:text-center">
          <EditableText path="aluminumDesignCost.headingPrefix" defaultValue="Design and Cost Considerations for " />
          <span className="service-title-accent">
            <EditableText path="aluminumDesignCost.headingHighlight" defaultValue="Aluminum CNC Parts" />
          </span>
        </h2>
        <p className="service-section-copy mt-6 md:mx-auto md:max-w-4xl md:text-center md:max-lg:max-w-[min(85%,48rem)]">
          <EditableText path="aluminumDesignCost.description" defaultValue="Part geometry, tolerance requirements and finishing specifications influence machining feasibility, part quality and quotation cost. Our DFM review focuses on the features that have the greatest impact." multiline />
        </p>

        <div className="mt-12">
          <div className="grid items-center gap-8 md:grid-cols-2 md:gap-10 lg:gap-12">
            <div className="relative order-1 aspect-[4/3] min-w-0 overflow-hidden rounded-xl md:order-none">
              <Image
                src="/aluminum-cnc-machining/precision-aluminum-cnc-milling-process.webp"
                alt="Precision aluminum CNC milling process with a cutting tool and a workpiece held in a vise"
                fill
                sizes="(min-width: 1200px) 552px, (min-width: 768px) 50vw, calc(100vw - 48px)"
                className="object-cover"
              />
            </div>
            <div className="contents min-w-0 md:block">
              <div>
                <h3 className="service-subsection-title">
                  <EditableText path="aluminumDesignCost.dfm.heading" defaultValue="DFM for Thin Walls, Deep Pockets and Critical Features" />
                </h3>
                <p className="service-section-copy mt-6">
                  <EditableText path="aluminumDesignCost.dfm.description" defaultValue="Thin-wall aluminum machining, deep cavities and large material-removal areas require careful process planning." multiline />
                </p>
              </div>
              <div className="order-2 min-w-0 md:mt-6 md:order-none">
              <ServiceTable
                variant="compact"
                columns={[{ header: "Design Feature", width: "38%", tone: "primary" }, { header: "What We Review", width: "62%" }]}
                rows={editableRows(DESIGN_FEATURES, "aluminumDesignCost.dfm.rows")}
                caption="Aluminum CNC part design features reviewed for manufacturability"
              />
              </div>
            </div>
          </div>

          <div className="mt-8">
            <p className="service-section-copy md:mx-auto md:max-w-4xl md:text-center md:max-lg:max-w-[min(85%,48rem)]">
              <EditableText path="aluminumDesignCost.dfm.wallPrefix" defaultValue="ApexBatch can machine aluminum walls down to " />
              <strong className="font-semibold text-white"><EditableText path="aluminumDesignCost.dfm.wallCapability" defaultValue="0.3 mm for suitable geometries" /></strong>
              <EditableText path="aluminumDesignCost.dfm.wallExplanation" defaultValue=". For most aluminum CNC designs, " />
              <strong className="font-semibold text-white"><EditableText path="aluminumDesignCost.dfm.wallStartingPoint" defaultValue="0.5 mm or thicker is a more robust starting point" /></strong>
              <EditableText path="aluminumDesignCost.dfm.wallSuffix" defaultValue=", providing better structural rigidity and greater flexibility during machining and inspection." />
              {" "}
              <EditableText path="aluminumDesignCost.dfm.tolerances" defaultValue="Reserve tight tolerances for dimensions that control fit, alignment or performance. Clear datums and GD&T callouts help define how these features are machined and inspected." multiline />
            </p>
          </div>
          <div className="mt-6 grid gap-6">
            <p className="service-section-copy md:mx-auto md:max-w-4xl md:text-center md:max-lg:max-w-[min(85%,48rem)]">
              <EditableText path="aluminumDesignCost.dfm.invitation" defaultValue="Have a complex aluminum component? Send your CAD files and drawings for a free DFM review." multiline />
            </p>
            <Link href="https://app.apexbatch.com/" rel="nofollow" className="cta-primary group justify-self-center text-center">
              <EditableText path="aluminumDesignCost.dfm.cta" defaultValue="Request a Manufacturing Review" />
              <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="mt-12 grid items-center gap-8 border-t border-white/25 pt-10 md:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] md:gap-10 lg:gap-12">
          <div className="order-2 min-w-0 md:order-none">
            <ServiceTable
              variant="compact"
              columns={[{ header: "Cost Factor", width: "32%", tone: "primary" }, { header: "Pricing Considerations", width: "68%" }]}
              rows={editableRows(COST_FACTORS, "aluminumDesignCost.cost.rows")}
              caption="Factors affecting aluminum CNC machining costs"
            />
          </div>
          <div className="order-1 min-w-0 md:order-none">
          <h3 className="service-subsection-title">
            <EditableText path="aluminumDesignCost.cost.heading" defaultValue="What Affects Aluminum CNC Machining Cost?" />
          </h3>
          <p className="service-section-copy mt-6">
            <EditableText path="aluminumDesignCost.cost.note" defaultValue="A DFM review can simplify machining and workholding, and identify finishing requirements that add cost without improving part function." multiline />
          </p>
          <p className="service-section-copy mt-4">
            <EditableText path="aluminumDesignCost.cost.guideIntro" defaultValue="For a detailed breakdown, see our CNC machining cost guide." linkText="CNC machining cost guide" linkHref="/blog/cnc-machining-cost" linkClassName="body-text-link body-text-link--dark" multiline />
          </p>
          </div>
        </div>
      </div>
    </section>
  );
}
