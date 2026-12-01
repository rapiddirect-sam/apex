import Image from "next/image";

export function CaseStudiesHero() {
  return (
    <section className="relative min-h-[300px] overflow-hidden bg-[#060606] pt-16">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/home/apexbatch-cnc-milling-in-process-machining.webp"
          alt="ApexBatch CNC milling operation"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-[linear-gradient(92deg,rgba(8,8,8,0.72)_0%,rgba(8,8,8,0.58)_42%,rgba(8,8,8,0.35)_70%,rgba(8,8,8,0.55)_100%)]" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_68%_28%,rgba(238,197,105,0.1),rgba(0,0,0,0)_38%)] opacity-30" />

      <div className="relative z-10 mx-auto flex min-h-[300px] max-w-[1240px] items-center px-6 lg:px-8">
        <div className="w-full">
          <div className="max-w-[920px]">
            <h1
              className="font-extrabold leading-[1.08] tracking-tight"
              style={{
                fontSize: "clamp(36px, 4.5vw, 56px)",
                marginBottom: "18px",
                maxWidth: "920px",
              }}
            >
              <span className="text-white">Case </span>
              <span className="text-[#EEC569]">Studies</span>
            </h1>
            <p
              className="max-w-[860px] whitespace-pre-line text-[#DDD5C6]"
              style={{ fontSize: "18px", lineHeight: 1.55, maxWidth: "860px" }}
            >
              ApexBatch helps customers across industries turn their designs into precision-manufactured parts, from prototypes to production. Explore our case studies to see how we solve real manufacturing challenges and meet project requirements.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
