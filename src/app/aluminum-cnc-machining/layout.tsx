import type { ReactNode } from "react";
import { getImageProps } from "next/image";
import {
  CNC_HERO_IMAGE_QUALITY,
  CNC_HERO_IMAGE_SIZES,
  CNC_HERO_RETIRED_SOURCES,
} from "@/lib/heroImageDefaults";
import { getAluminumPageContent } from "./content";
import { resolveHeroImageSource } from "@/lib/heroImageSource";
import { ALUMINUM_FEATURE_IMAGE } from "@/lib/aluminumPageImages";

export default async function AluminumCNCMachiningLayout({ children }: { children: ReactNode }) {
  const { content } = await getAluminumPageContent();
  const heroImage = resolveHeroImageSource(
    content,
    "hero.image",
    ALUMINUM_FEATURE_IMAGE,
    CNC_HERO_RETIRED_SOURCES
  );
  const {
    props: { src, srcSet, sizes },
  } = getImageProps({
    alt: "Aluminum CNC Machining Services",
    src: heroImage,
    fill: true,
    sizes: CNC_HERO_IMAGE_SIZES,
    quality: CNC_HERO_IMAGE_QUALITY,
    priority: true,
    fetchPriority: "high",
  });

  return (
    <>
      <link
        rel="preload"
        as="image"
        href={src}
        {...(srcSet ? { imageSrcSet: srcSet, imageSizes: sizes ?? "" } : {})}
        fetchPriority="high"
      />
      {children}
    </>
  );
}
