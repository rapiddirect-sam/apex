import { StaticImage } from "@/components/ui/StaticImage";

export function EMIResult() {
  return (
    <section className="bg-[#34312F] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-[1200px] items-center gap-8 px-6 sm:grid-cols-[0.95fr_1.05fr] sm:gap-10 lg:gap-16">
        <div className="relative aspect-[3/2] w-full max-w-[460px] justify-self-center overflow-hidden rounded-xl border border-white/10 sm:justify-self-start">
          <StaticImage
            defaultSrc="/case-studies/cnc-machined-parts-protective-shipment-packaging-emi.webp"
            alt="Protectively packaged CNC-machined parts prepared for shipment to Electric MotoStudent ISAT"
            fill
            sizes="(max-width: 1023px) 100vw, 460px"
            className="object-cover"
          />
        </div>

        <div>
          <h2 className="service-section-title text-white">
            Project <span className="service-title-accent">Result</span>
          </h2>
          <div className="service-section-copy section-reading-copy mt-6 space-y-5">
            <p>
              ApexBatch completed and dispatched the full order within <strong className="font-semibold text-white">12 working days</strong>, helping EMI stay on track for its planned motorcycle build.
            </p>
            <p>
              The 35-part-number order was released with designated critical dimensions inspected and every component identified by part number. This gave EMI a clearly organized set of components to verify and prepare for assembly, reducing additional sorting and identification work during a time-sensitive build.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
