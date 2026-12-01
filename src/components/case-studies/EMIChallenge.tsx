import { StaticImage } from "@/components/ui/StaticImage";

export function EMIChallenge() {
  return (
    <section className="bg-black py-20 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-[1200px] items-center gap-8 px-6 sm:grid-cols-[0.95fr_1.05fr] sm:gap-10 lg:gap-16">
        <div>
          <h2 className="service-section-title text-white">
            The <span className="service-title-accent">Challenge</span>
          </h2>
          <div className="service-section-copy section-reading-copy mt-6 space-y-5">
            <p>
              Managing <strong className="font-semibold text-white">35 distinct part numbers</strong> within a short production window was the main challenge.
            </p>
            <p>
              Most part numbers called for only <strong className="font-semibold text-white">one or two pieces</strong>, but every line item still required drawing review, programming, workholding preparation, machining, inspection, and part-level identification.
            </p>
            <p>
              EMI needed the complete order inspected, clearly labeled, and ready ahead of its November 19 assembly milestone.
            </p>
          </div>
        </div>

        <div className="relative aspect-[3/2] w-full max-w-[460px] justify-self-center overflow-hidden rounded-xl border border-white/10 sm:justify-self-end">
          <StaticImage
            defaultSrc="/case-studies/cnc-machined-metal-ring-component-central-bore-emi.webp"
            alt="CNC-machined metal ring component with a central bore for Electric MotoStudent ISAT"
            fill
            sizes="(max-width: 1023px) 100vw, 54vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
