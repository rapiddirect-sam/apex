import { ServiceTable } from "@/components/ui/ServiceTable";

const projectBriefRows = [
  ["Order profile", "High-mix, low-volume manufacturing"],
  ["Application", "Electric racing motorcycle assembly"],
  ["Components", "Shafts, spacers, locating components, and mechanical assembly parts"],
  ["Manufacturing process", "CNC machining"],
  ["Materials", "5083 aluminum alloy, C45 medium-carbon steel, and 42CrMo4 alloy steel"],
];

export function EMIProjectBrief() {
  return (
    <section className="bg-[#34312F] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-[1200px] items-stretch gap-8 px-6 sm:grid-cols-[1.05fr_0.95fr] sm:gap-10 lg:gap-16">
        <ServiceTable
          columns={[
            { header: "", width: "34%", tone: "primary" },
            { header: "", width: "66%" },
          ]}
          rows={projectBriefRows}
          variant="compact"
          showHeader={false}
          caption="Electric MotoStudent ISAT project brief"
          className="self-center"
        />

        <div className="flex self-stretch flex-col justify-center">
          <h2 className="service-section-title text-white">
            Project <span className="service-title-accent">Brief</span>
          </h2>
          <p className="service-section-copy section-reading-copy mt-6">
            ISAT, an engineering school in Nevers, France, is set to become the first French school to compete in MotoStudent, an international university-level motorcycle engineering competition.
          </p>
          <p className="service-section-copy section-reading-copy mt-5">
            Its student team, Electric MotoStudent ISAT (EMI), is developing an electric motorcycle for the 2027 competition.
          </p>
          <p className="service-section-copy section-reading-copy mt-5">
            ApexBatch supported EMI&apos;s build by CNC machining low-volume components across multiple part drawings and three material grades.
          </p>
        </div>
      </div>
    </section>
  );
}
