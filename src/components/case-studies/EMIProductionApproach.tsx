import { StaticImage } from "@/components/ui/StaticImage";

export function EMIProductionApproach() {
  return (
    <section className="bg-[#34312F] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid items-center gap-8 sm:grid-cols-[0.95fr_1.05fr] sm:gap-10 lg:gap-16">
          <div className="flex w-full max-w-[460px] flex-col gap-8 justify-self-center sm:justify-self-start">
            <h2 className="service-section-title text-white">
              Production <span className="service-title-accent">Approach</span>
            </h2>
            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-xl border border-white/10">
              <StaticImage
                defaultSrc="/case-studies/cnc-machined-cylindrical-metal-component-emi.webp"
                alt="CNC-machined cylindrical metal component for Electric MotoStudent ISAT"
                fill
                sizes="(max-width: 1023px) 100vw, 460px"
                className="object-cover"
              />
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#EEC569]">
              01
            </p>
            <h3 className="mt-3 text-2xl font-bold leading-tight text-white sm:text-3xl">
              Drawing Review and Flexible Workholding
            </h3>
            <div className="service-section-copy section-reading-copy mt-6 space-y-5">
              <p>
                After receiving the drawing package, ApexBatch reviewed material requirements, machining routes, tolerance criteria, and inspection needs.
              </p>
              <p>
                Quotation, CNC programming, workholding preparation, and production scheduling moved forward in parallel, making effective use of the short production window.
              </p>
              <p>
                Where part geometry allowed, components with similar machining requirements were grouped for processing. Common soft jaws and quick-change fixtures reduced setup changes while maintaining the features and tolerances specified on each drawing.
              </p>
            </div>
          </div>

        </div>

        <div className="mt-14 grid items-center gap-8 border-t border-white/10 pt-14 sm:grid-cols-[1.05fr_0.95fr] sm:gap-10 lg:mt-16 lg:gap-16 lg:pt-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#EEC569]">
              02
            </p>
            <h3 className="mt-3 text-2xl font-bold leading-tight text-white sm:text-3xl">
              Inspection and Part-Level Identification
            </h3>
            <div className="service-section-copy section-reading-copy mt-6 space-y-5">
              <p>
                Where specified in the drawings, ISO 2768-m general tolerances and Ra 3.2 μm surface-roughness requirements were applied. All designated critical dimensions underwent <strong className="font-semibold text-white">100% inspection</strong> before release.
              </p>
              <p>
                Each component was labeled and packed by part number, allowing EMI to verify the shipment against the order and identify individual parts during assembly.
              </p>
            </div>
          </div>

          <div className="relative aspect-square w-full max-w-[307px] self-center justify-self-center overflow-hidden rounded-xl border border-white/10 sm:justify-self-end">
            <StaticImage
              defaultSrc="/case-studies/cnc-machined-metal-assembly-components-emi.webp"
              alt="CNC-machined metal assembly components produced for the EMI motorcycle project"
              fill
              sizes="(max-width: 1023px) 100vw, 460px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
