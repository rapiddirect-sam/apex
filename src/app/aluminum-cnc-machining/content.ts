import { cache } from "react";
import { getPageContent } from "@/lib/pageContent";
import { ALUMINUM_FEATURE_IMAGE, ALUMINUM_FEATURE_ALT } from "@/lib/aluminumPageImages";
import { CNC_HERO_DEFAULT_SRC, CNC_HERO_RETIRED_SOURCES } from "@/lib/heroImageDefaults";
import { resolveHeroImageSource } from "@/lib/heroImageSource";

// Seed the new page from the CNC hero while keeping edits on its own CMS slug.
export const getAluminumPageContent = cache(async () => {
  const [source, page] = await Promise.all([
    getPageContent("/cnc-machining"),
    getPageContent("/aluminum-cnc-machining"),
  ]);
  const sourceHero = source.content?.hero;
  const pageHero = page.content?.hero;

  return {
    content: {
      ...page.content,
      hero: {
        ...(sourceHero && typeof sourceHero === "object" ? sourceHero : {}),
        titlePrefix: "Aluminum ",
        titleHighlight: "CNC Machining Services",
        description:
          "Precision aluminum CNC machining for custom housings, brackets, plates and complex structural components. Based in Shenzhen, China, ApexBatch is a precision aluminum parts manufacturer that matches alloy selection, machining strategies and finishing processes to your part's critical dimensions, assembly fit and functional requirements.",
        ctaPrimary: "Request an Aluminum CNC Quote",
        ctaPrimaryHref: "https://app.apexbatch.com/",
        ctaSecondary: "Contact Our Team",
        ctaSecondaryHref: "https://apexbatch.com/contact",
        metrics: [
          { value: "350+", label: "CNC Machines" },
          { value: "Precision Down to 0.003 mm", label: "Applicable Features" },
          { value: "50k+", label: "Projects Delivered" },
          { value: "98%", label: "On-Time Delivery" },
        ],
        ...(pageHero && typeof pageHero === "object" ? pageHero : {}),
        image: resolveHeroImageSource(page.content, "hero.image", ALUMINUM_FEATURE_IMAGE, [CNC_HERO_DEFAULT_SRC, ...CNC_HERO_RETIRED_SOURCES]),
        imageAlt: ALUMINUM_FEATURE_ALT,
      },
    },
    version: page.version,
  };
});
