import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EditableText } from "@/components/cms";

const REVIEW_AREAS = [
  {
    id: "shaftsAndWalls",
    title: "Long Shafts & Thin Walls",
    description: "Review part support and material removal strategies to minimize vibration and clamping distortion.",
  },
  {
    id: "threadsAndReliefs",
    title: "Threads & Relief Grooves",
    description: "Identify necessary tool clearances, thread reliefs, and engagement lengths for reliable assembly.",
  },
  {
    id: "fitsAndTolerances",
    title: "Bearing Fits & Geometric Tolerances",
    description: "Define functional diameters and datum relationships to avoid unnecessary tight tolerances on non-critical features.",
  },
  {
    id: "boresAndInternalFeatures",
    title: "Bores & Internal Features",
    description: "Evaluate tool access for deep bores, internal grooves, and recessed shoulders.",
  },
];

export function CMTDesignGuidelines() {
  return (
    <section className="relative overflow-hidden bg-[#34312F] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid items-start gap-6 md:grid-cols-[1.18fr_0.82fr] md:items-center md:gap-8 lg:gap-16">
          <div className="contents min-w-0 text-center md:order-2 md:block md:text-left">
            <h2 className="service-section-title order-1 text-white">
              <EditableText path="designGuidelines.turningReviewHeading" defaultValue="CNC Turning DFM Review for " />
              <span className="service-title-accent">
                <EditableText path="designGuidelines.turningReviewHighlight" defaultValue="Cost-Efficient Production" />
              </span>
            </h2>
            <p className="service-section-copy order-3 md:mt-6 md:max-w-[470px]">
              <EditableText
                path="designGuidelines.turningReviewNextStep"
                defaultValue="Send us your CAD files and drawings for practical feedback on critical fits, tolerances, and features that drive machining cost."
                multiline
              />
            </p>
            <Link href="https://app.apexbatch.com/" className="cta-primary group order-4 inline-flex justify-self-center md:mt-8">
              <EditableText path="designGuidelines.turningReviewCta" defaultValue="Request Your Free DFM Review" />
              <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="order-2 min-w-0 space-y-3 text-left md:order-1">
            {REVIEW_AREAS.map(({ id, title, description }) => {
              const path = `designGuidelines.turningReviewAreas.${id}`;
              return (
                <article key={id} className="border-l-2 border-[#EEC569]/60 bg-[#292624]/80 px-6 py-5 sm:px-7">
                  <h3 className="section-card-title">
                    <EditableText path={`${path}.title`} defaultValue={title} />
                  </h3>
                  <p className="section-card-copy mt-3">
                    <EditableText path={`${path}.description`} defaultValue={description} multiline />
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
