import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { EditableImage, EditableText } from "@/components/cms";
import { ServiceTable } from "@/components/ui/ServiceTable";
import { SheetMetalSteps } from "@/components/sheet-metal/SheetMetalSteps";

const FILE_REQUIREMENTS = [
  { id: "profiles", label: "DXF or DWG", detail: "Flat profiles at their intended dimensions, with closed contours and clearly defined units." },
  { id: "step", label: "STEP", detail: "Parts requiring bending or additional fabrication." },
  { id: "drawing", label: "PDF drawing", detail: "Critical tolerances, finish, and inspection specifications." },
  { id: "project", label: "Project details", detail: "Material, thickness, quantity, and required delivery date." },
];

const LEAD_TIMES = [
  { id: "review", service: "Engineering Review & Quotation", estimate: "Within 24 hours (target)" },
  { id: "prototype", service: "Simple Metal Prototype Parts (1–10 pcs)", estimate: "3–5 days" },
  { id: "batch", service: "Batch Production", estimate: "Confirmed with your quote" },
];

const STEPS = [
  "Upload your CAD files.",
  "Receive DFM feedback and a detailed quote.",
  "Approve your order for production.",
  "Receive inspected parts.",
];

export function LCQuote() {
  return (
    <section className="bg-black py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <h2 className="service-section-title text-left md:text-center">
          <EditableText path="quote.heading" defaultValue="Get Your " />
          <span className="service-title-accent">
            <EditableText path="quote.highlight" defaultValue="Laser Cutting Quote" />
          </span>
        </h2>
        <div className="mt-10 grid items-center gap-8 md:grid-cols-2 lg:gap-12">
          <div className="min-w-0">
            <h3 className="service-subsection-title">
              <EditableText path="quote.filesHeading" defaultValue="Prepare Your CAD Files" />
            </h3>
            <p className="service-section-copy mt-4">
              <EditableText path="quote.filesIntro" defaultValue="For an accurate online laser cutting quote, provide:" />
            </p>
            <ul className="service-section-copy mt-4 list-disc space-y-3 pl-5 marker:text-[#EEC569]">
              {FILE_REQUIREMENTS.map(({ id, label, detail }) => (
                <li key={id}>
                  <strong className="text-white">
                    <EditableText path={`quote.files.${id}.label`} defaultValue={label} />:
                  </strong>{" "}
                  <EditableText path={`quote.files.${id}.detail`} defaultValue={detail} />
                </li>
              ))}
            </ul>
            <p className="section-support-copy mt-5">
              <EditableText
                path="quote.geometryNote"
                defaultValue="Submit the actual part geometry without duplicate cutting lines or manual kerf compensation."
              />
            </p>
          </div>
          <div className="min-w-0">
            <div className="relative aspect-[1155/696] overflow-hidden rounded-xl border border-white/10">
              <EditableImage
                path="quote.uploadImage"
                defaultSrc="/laser-cutting/upload-sheet-metal-fabrication-drawing-online-to-get-quote.avif"
                alt="Uploading a sheet metal fabrication drawing for an online quote"
                fill
                sizes="(min-width: 1200px) 552px, (min-width: 768px) 50vw, 100vw"
                className="object-contain"
              />
            </div>
            <div className="mt-6 flex justify-center">
              <Link href="https://app.apexbatch.com/" className="cta-primary group">
                <EditableText path="quote.cta" defaultValue="Upload CAD Files" />
                <ArrowRight aria-hidden="true" className="size-5 shrink-0 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-10 grid border-t border-[#D09947]/50 pt-10 md:mt-14 md:grid-cols-2 md:pt-14">
          <div className="min-w-0 md:pr-6 lg:pr-8">
            <h3 className="service-subsection-title">
              <EditableText path="quote.costHeading" defaultValue="Laser Cutting Cost and Lead Time" />
            </h3>
            <p className="service-section-copy mt-4">
              <EditableText
                path="quote.costIntro"
                defaultValue="Your quotation reflects material usage, sheet thickness, cut length, piercing points, order quantity, and secondary operations."
              />
            </p>
            <ServiceTable
              caption="Laser Cutting Cost and Lead Time"
              variant="compact"
              className="mt-5 [&_table]:table-fixed [&_table]:break-words max-sm:[&_td]:px-2.5 max-sm:[&_th]:px-2.5"
              columns={[
                { header: "Service", width: "55%" },
                { header: "Estimated Lead Time", width: "45%" },
              ]}
              rows={LEAD_TIMES.map(({ id, service, estimate }) => [
                <EditableText key="service" path={`quote.leadTimes.${id}.service`} defaultValue={service} />,
                <EditableText key="estimate" path={`quote.leadTimes.${id}.estimate`} defaultValue={estimate} />,
              ])}
            />
            <p className="section-support-copy mt-5">
              <EditableText
                path="quote.scheduleNote"
                defaultValue="Additional fabrication and finishing requirements are included in your production schedule."
              />
            </p>
          </div>
          <div className="min-w-0 border-t border-white/20 pt-8 mt-8 md:mt-0 md:border-t-0 md:border-l md:pt-0 md:pl-6 lg:pl-8">
            <h3 className="service-subsection-title">
              <EditableText path="quote.deliveryHeading" defaultValue="From Drawing to Delivery" />
            </h3>
            <SheetMetalSteps steps={STEPS} path="quote.steps" className="mt-5" />
          </div>
        </div>
      </div>
    </section>
  );
}
