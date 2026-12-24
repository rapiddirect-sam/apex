import { EditableText } from "@/components/cms";

const OPTIONS = [
  {
    id: "prototype",
    title: "Prototype & Functional Validation",
    description: "Validate shaft and bore dimensions, rotational performance, and assembly interfaces through rapid CNC prototyping.",
    linkText: "rapid CNC prototyping",
    linkHref: "/blog/rapid-cnc-prototyping",
    points: ["Functional prototypes", "Bearing and mating fit verification", "Design iterations"],
  },
  {
    id: "highMix",
    title: "High-Mix, Low-Volume Turning",
    description: "Our low-volume CNC machining capabilities accommodate multiple part numbers through flexible production planning.",
    linkText: "low-volume CNC machining",
    linkHref: "/blog/low-volume-cnc-machining",
    points: ["Flexible lathe setups", "Multiple diameters and part configurations", "Multi-part order coordination"],
  },
  {
    id: "repeat",
    title: "Repeat Batch Production",
    description: "Improve repeatability and unit cost efficiency through established turning processes.",
    points: ["Optimized machining cycles", "Tool wear compensation", "Consistent diameters and threaded features"],
  },
];

export function CMTSolutions() {
  return (
    <section className="bg-[#34312F] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <h2 className="service-section-title mx-auto max-w-4xl text-left text-white lg:text-center">
          <EditableText path="turningProduction.heading" defaultValue="CNC Turning Services for " />
          <span className="service-title-accent">
            <EditableText path="turningProduction.headingHighlight" defaultValue="Prototypes & Repeat Production" />
          </span>
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 md:max-lg:grid-cols-4 lg:grid-cols-3">
          {OPTIONS.map(({ id, title, description, points, linkText, linkHref }) => {
            const path = `turningProduction.options.${id}`;
            return (
              <article key={id} className="flex flex-col border border-white/10 bg-[#1A1918] p-6 text-left md:max-lg:col-span-2 md:max-lg:last:col-start-2">
                <h3 className="section-card-title">
                  <EditableText path={`${path}.title`} defaultValue={title} />
                </h3>
                <p className="section-card-copy mt-3">
                  <EditableText
                    path={`${path}.description`}
                    defaultValue={description}
                    linkText={linkText}
                    linkHref={linkHref}
                    linkClassName="body-text-link body-text-link--dark"
                    multiline
                  />
                </p>
                <ul className="section-card-copy mt-4 list-disc space-y-2 pl-5 marker:text-[#EEC569]">
                  {points.map((point, index) => (
                    <li key={point}>
                      <EditableText path={`${path}.points.${index}`} defaultValue={point} />
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
