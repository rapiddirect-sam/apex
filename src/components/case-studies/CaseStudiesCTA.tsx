import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StaticImage } from "@/components/ui/StaticImage";

export function CaseStudiesCTA() {
  return (
    <section className="relative overflow-hidden py-[120px]">
      <div className="absolute inset-0">
        <StaticImage
          defaultSrc="/quality/apexbatch-cnc-machining-workshop-with-operators.webp"
          alt="ApexBatch CNC machining workshop"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.95)_0%,rgba(0,0,0,0.8)_50%,rgba(0,0,0,0.6)_100%)]" />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-[18px] text-white" style={{ fontSize: "46px", fontWeight: 700, letterSpacing: "-0.015em", lineHeight: 1.1 }}>
            Have a Project to Manufacture?
          </h2>
          <p className="mb-9 text-lg leading-[1.6] text-[#C5C6C9]">
            Share your drawings, quantities, and project requirements. Our team will help identify the right manufacturing approach and next steps.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="https://app.apexbatch.com/" className="cta-primary group">
              Get Production Quote
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <Link href="/contact" className="cta-secondary">
              Talk to an Engineer
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
