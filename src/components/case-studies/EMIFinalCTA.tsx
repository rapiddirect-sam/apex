import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function EMIFinalCTA() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-24 lg:py-[120px]">
      <Image
        src="/quality/apexbatch-cnc-machining-workshop-with-operators.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.95)_0%,rgba(0,0,0,0.82)_50%,rgba(0,0,0,0.68)_100%)]" />

      <div className="relative mx-auto grid max-w-[1200px] gap-x-8 gap-y-7 px-6 sm:grid-cols-2 sm:gap-x-10 lg:gap-x-16">
        <h2 className="order-1 text-[clamp(2rem,3.1vw,2.875rem)] font-bold leading-[1.1] tracking-[-0.015em] text-white sm:col-start-2">
          Need CNC Support for a Multi-Part Build?
        </h2>

        <div className="order-2 sm:order-1 sm:col-start-1 sm:row-start-1 sm:row-span-2 sm:flex sm:items-center">
          <p className="service-section-copy section-reading-copy max-w-xl text-[#C5C6C9]">
            ApexBatch provides CNC machining for projects involving varied components, material grades, small order quantities, and defined inspection requirements. From drawing review and fixture planning to dimensional inspection and part identification, our team helps keep complex orders aligned with your production schedule.
          </p>
        </div>

        <div className="order-3 flex flex-wrap gap-4 sm:col-start-2">
          <Link href="https://app.apexbatch.com/" className="cta-primary group">
            Request a Production Quote
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link href="/contact" className="cta-secondary">
            Discuss Your Project With an Engineer
          </Link>
        </div>
      </div>
    </section>
  );
}
