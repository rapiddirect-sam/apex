import Image from "next/image";

export function EMITestimonial() {
  return (
    <section className="bg-black py-14 sm:py-16 lg:py-20">
      <div className="relative mx-auto max-w-[1080px] px-6">
        <blockquote className="relative z-10 mx-auto max-w-[820px] text-center text-[clamp(0.9375rem,1.35vw,1.125rem)] font-normal italic leading-[1.7] text-[#C5C1BD]">
          “The quality is really great. We double-checked several dimensions on selected components, and the results were excellent. Partnering with ApexBatch is a great match for us in terms of both manufacturing quality and lead times.”
        </blockquote>

        <footer className="relative z-10 mx-auto mt-6 flex max-w-[820px] items-center justify-center gap-3">
          <Image
            src="/case-studies/emi-team-leader-maxence-picard-elissalde.webp"
            alt="Maxence PICARD-ELISSALDE, Team Leader at Electric MotoStudent ISAT"
            width={56}
            height={56}
            className="h-14 w-14 rounded-full border border-white/15 object-cover"
          />
          <div className="text-left">
            <p className="text-sm font-semibold text-white">
              Maxence PICARD-ELISSALDE
            </p>
            <p className="mt-1 text-xs text-[#AAA7A3]">
              Team Leader, Electric MotoStudent ISAT (EMI)
            </p>
          </div>
        </footer>
      </div>
    </section>
  );
}
