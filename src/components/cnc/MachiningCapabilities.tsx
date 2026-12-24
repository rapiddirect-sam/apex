import type { ReactNode } from "react";
import { EditableImage, EditableText } from "@/components/cms";

interface MachiningCapability {
  title: string;
  description: string;
  specs: string[];
  image: string;
  imageAlt?: string;
}

export function MachiningCapabilities({
  heading,
  headingHighlight,
  headingPath,
  cards,
  cardsPath,
  showQuoteButtons = false,
  children,
}: {
  heading: string;
  headingHighlight: string;
  headingPath: string;
  cards: MachiningCapability[];
  cardsPath: string;
  showQuoteButtons?: boolean;
  children: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-[#34312F] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <h2 className="service-section-title text-left text-white md:text-center">
          <EditableText path={`${headingPath}Heading`} defaultValue={heading} />
          <span className="service-title-accent">
            <EditableText path={`${headingPath}Highlight`} defaultValue={headingHighlight} />
          </span>
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:mt-[72px]">
          {cards.map((card, index) => {
            const path = `${cardsPath}.${index}`;

            return (
              <div key={card.title} className="flex h-full flex-col overflow-hidden bg-[#1A1A1A]">
                <div className="relative h-[220px] overflow-hidden">
                  <EditableImage
                    path={`${path}.image`}
                    defaultSrc={card.image}
                    alt={card.imageAlt ?? card.title}
                    fill
                    sizes="(min-width: 1200px) 368px, (min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="section-card-title mb-4">
                    <EditableText path={`${path}.title`} defaultValue={card.title} />
                  </h3>
                  <p className="section-card-copy mb-5">
                    <EditableText path={`${path}.description`} defaultValue={card.description} multiline />
                  </p>
                  <ul className="section-card-copy space-y-2">
                    {card.specs.map((spec, specIndex) => (
                      <li key={spec} className="flex items-baseline gap-3">
                        <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-[#D09947]" />
                        <EditableText path={`${path}.specs.${specIndex}`} defaultValue={spec} />
                      </li>
                    ))}
                  </ul>
                  {showQuoteButtons && (
                    <div className="mt-auto pt-6">
                      <a href="https://app.apexbatch.com/" target="_blank" rel="noopener noreferrer" className="cta-primary">
                        Request a Quote
                      </a>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <p className="service-section-copy section-intro-copy mt-8 max-md:text-left!">
          {children}
        </p>
      </div>
    </section>
  );
}
