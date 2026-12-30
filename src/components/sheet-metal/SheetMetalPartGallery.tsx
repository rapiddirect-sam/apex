import { StaticImage } from "@/components/ui/StaticImage";

export function SheetMetalPartGallery({ examples }: { examples: { src: string; alt: string }[] }) {
  return (
    <div className="mt-3 grid grid-cols-2 gap-4 md:grid-cols-5">
      {examples.map(({ src, alt }, index) => (
        <figure
          key={src}
          className={`group relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-[#1A1918] ${
            index === 4
              ? "col-span-2 w-[calc((100%-1rem)/2)] justify-self-center md:col-span-1 md:w-auto md:justify-self-stretch"
              : ""
          }`}
        >
          <StaticImage
            defaultSrc={src}
            alt={alt}
            fill
            sizes="(min-width: 1200px) 218px, (min-width: 768px) 20vw, 45vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </figure>
      ))}
    </div>
  );
}
