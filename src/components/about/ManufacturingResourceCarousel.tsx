"use client";

import { useCallback, useRef, useState, type ReactNode } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { EditableImage, EditableText } from "@/components/cms";

interface ResourceCard {
  title: string;
  description: string;
  descriptionLinks?: { text: string; href: string }[];
  serviceLink?: { text: string; href: string };
  image: string;
  imageAlt?: string;
  imageAlignTop?: boolean;
  supportingImage?: string;
  supportingImageAlt?: string;
  additionalSupportingImage?: string;
  additionalSupportingImageAlt?: string;
}

interface ResourceCarouselProps {
  content: {
    headingPrefix: string;
    headingHighlight: string;
    description?: string;
    workshops: ResourceCard[];
    automation?: string;
  };
  contentPath: string;
  itemLabel: string;
  cardHeading?: "h3" | "h4";
  fitContent?: boolean;
  cardSize?: "compact" | "standard";
  footer?: ReactNode;
  animation?: Pick<typeof import("framer-motion").motion, "div" | "p">;
}

function WorkshopCard({
  workshop,
  path,
  heading: Heading,
  isActive,
  fitContent,
  cardSize,
}: {
  workshop: ResourceCard;
  path: string;
  heading: "h3" | "h4" | "p";
  isActive: boolean;
  fitContent: boolean;
  cardSize: "compact" | "standard";
}) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const isCompact = cardSize === "compact";
  const { supportingImage, supportingImageAlt, additionalSupportingImage, additionalSupportingImageAlt } = workshop;
  const imageViews = [
    {
      src: workshop.image,
      alt: workshop.imageAlt ?? workshop.title,
      path: `${path}.image`,
      label: "Workshop",
    },
    ...(supportingImage
      ? [{
          src: supportingImage,
          alt: supportingImageAlt ?? `${workshop.title} supporting equipment`,
          path: `${path}.supportingImage`,
          label: "Equipment",
        }]
      : []),
    ...(additionalSupportingImage
      ? [{
          src: additionalSupportingImage,
          alt: additionalSupportingImageAlt ?? `${workshop.title} additional equipment`,
          path: `${path}.additionalSupportingImage`,
          label: "Equipment",
        }]
      : []),
  ];
  const displayedView = imageViews[activeImageIndex] ?? imageViews[0];

  return (
    <article
      className={`group h-full overflow-hidden rounded-2xl bg-[#111111]${fitContent ? " flex flex-col" : ""}${isCompact ? " mx-auto max-w-[460px]" : ""}`}
      style={{
        border: isActive
          ? "2px solid #D09947"
          : "1px solid rgba(255,255,255,0.18)",
        boxShadow: isActive
          ? "0 0 0 1px rgba(208,153,71,0.25), 0 6px 20px rgba(0,0,0,0.26)"
          : "0 4px 16px rgba(0,0,0,0.20)",
      }}
    >
      <div
        className={`relative shrink-0 overflow-hidden ${isCompact ? "aspect-[3/2]" : "h-[260px] sm:h-[300px]"}`}
      >
        <EditableImage
          path={displayedView.path}
          defaultSrc={displayedView.src}
          alt={displayedView.alt}
          fill
          sizes={isCompact
            ? "(min-width: 960px) 460px, (min-width: 768px) 52vw, (min-width: 508px) 460px, 100vw"
            : fitContent
              ? "(min-width: 1200px) 600px, (min-width: 768px) 52vw, calc(100vw - 48px)"
              : "(max-width: 767px) 84vw, 52vw"}
          className={fitContent ? `object-cover${workshop.imageAlignTop ? " object-top" : ""}` : "object-cover transition-transform duration-500 group-hover:scale-[1.03]"}
        />
        {imageViews.length > 1 ? (
          <div className="absolute bottom-3 left-3 z-10 flex items-end gap-2 rounded-lg bg-black/70 p-1.5 backdrop-blur-sm">
            {imageViews.map((view, imageIndex) => (
              <button
                key={view.path}
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  setActiveImageIndex(imageIndex);
                }}
                aria-pressed={activeImageIndex === imageIndex}
                className={`overflow-hidden rounded border transition-colors ${
                  activeImageIndex === imageIndex
                    ? "border-[#EEC569]"
                    : "border-white/25 opacity-75 hover:opacity-100"
                }`}
              >
                <span className="relative block h-10 w-14">
                  <EditableImage
                    path={view.path}
                    defaultSrc={view.src}
                    alt={view.alt}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </span>
                <span className="sr-only">Show {view.label.toLowerCase()} view</span>
              </button>
            ))}
            <span className="pb-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#EEC569]">
              {displayedView.label}
            </span>
          </div>
        ) : null}
      </div>
      <div className={`${isCompact ? "min-h-[144px] p-5" : "min-h-[178px] p-5 sm:p-6"}${fitContent ? " flex-1" : ""}`}>
        <Heading className="section-card-title section-card-title--accent">
          <EditableText
            path={`${path}.title`}
            defaultValue={workshop.title}
            className={Heading === "h4" ? undefined : "text-[#EEC569]"}
          />
        </Heading>
        <p className={fitContent ? "section-card-copy mt-3" : "body-copy mt-3"}>
          <EditableText
            path={`${path}.description`}
            defaultValue={workshop.description}
            inlineLinks={workshop.descriptionLinks}
            linkClassName="body-text-link body-text-link--dark"
            linksDisabled={!isActive}
            multiline
          />
        </p>
        {workshop.serviceLink && (
          <div className="mt-3 flex justify-end">
            <Link
              href={workshop.serviceLink.href}
              tabIndex={isActive ? undefined : -1}
              className={`body-text-link body-text-link--dark inline-flex items-center gap-1.5 text-sm font-medium${isActive ? "" : " pointer-events-none"}`}
            >
              {workshop.serviceLink.text}
              <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}

function getNormalizedDiff(index: number, activeIndex: number, length: number) {
  let diff = index - activeIndex;
  while (diff > length / 2) diff -= length;
  while (diff < -length / 2) diff += length;
  return diff;
}

export function ManufacturingResourceCarousel({
  content,
  contentPath,
  itemLabel,
  cardHeading = "h3",
  fitContent = false,
  cardSize = fitContent ? "compact" : "standard",
  footer,
  animation,
}: ResourceCarouselProps) {
  const AnimatedDiv = animation?.div ?? "div";
  const AnimatedParagraph = animation?.p ?? "p";
  const [position, setPosition] = useState(0);
  const swipeStartX = useRef<number | null>(null);
  const itemCount = content.workshops.length;
  const activeIndex = ((position % itemCount) + itemCount) % itemCount;

  const goTo = useCallback(
    (index: number) => {
      if (!fitContent) {
        setPosition((index + itemCount) % itemCount);
        return;
      }

      setPosition(position + getNormalizedDiff(index, activeIndex, itemCount));
    },
    [activeIndex, fitContent, itemCount, position]
  );

  const handleTouchStart = (event: React.TouchEvent) => {
    swipeStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    const startX = swipeStartX.current;
    const endX = event.changedTouches[0]?.clientX;
    swipeStartX.current = null;

    if (startX === null || endX === undefined || Math.abs(endX - startX) < 48) {
      return;
    }

    goTo(activeIndex + (endX < startX ? 1 : -1));
  };

  const getCardLayout = (diff: number) => {
    const cardWidth = "52%";

    if (diff === 0) {
      return {
        left: "24%",
        width: cardWidth,
        y: 0,
        scale: 1,
        opacity: 1,
        zIndex: 30,
      };
    }
    if (diff === -1) {
      return {
        left: "-14%",
        width: cardWidth,
        y: 20,
        scale: 0.93,
        opacity: 0.78,
        zIndex: 10,
      };
    }
    if (diff === 1) {
      return {
        left: "62%",
        width: cardWidth,
        y: 20,
        scale: 0.93,
        opacity: 0.78,
        zIndex: 10,
      };
    }
    return {
      left: diff < 0 ? "-70%" : "118%",
      width: cardWidth,
      y: 28,
      scale: 0.88,
      opacity: 0,
      zIndex: 0,
    };
  };

  // Keep separate offscreen slots on both sides so a card can leave on the same side it approached.
  const desktopSlides = fitContent
    ? [-2, -1, 0, 1, 2].map((diff) => {
        const slot = position + diff;
        return { key: slot, index: ((slot % itemCount) + itemCount) % itemCount, diff };
      })
    : content.workshops.map((workshop, index) => ({
        key: workshop.title,
        index,
        diff: getNormalizedDiff(index, activeIndex, itemCount),
      }));

  return (
    <section className={fitContent ? "overflow-hidden bg-black py-20 sm:py-24 lg:py-28" : "overflow-hidden bg-[#34312F] py-16 md:py-24 px-4 sm:px-6 md:px-10"}>
      <div className={fitContent ? "mx-auto max-w-[1200px] px-6" : "mx-auto max-w-[1280px]"}>
        <AnimatedDiv
          {...(animation && { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } })}
          className={fitContent ? "mx-auto max-w-4xl text-left md:text-center" : "mx-auto max-w-4xl text-center"}
        >
          <h2 className="section-title">
            <EditableText
              path={`${contentPath}.headingPrefix`}
              defaultValue={content.headingPrefix}
            />
            <span className="text-[#EEC569]">
              <EditableText
                path={`${contentPath}.headingHighlight`}
                defaultValue={content.headingHighlight}
              />
            </span>
          </h2>
          {content.description && (
            <p className="section-intro-copy body-copy mt-5">
              <EditableText path={`${contentPath}.description`} defaultValue={content.description} multiline />
            </p>
          )}
        </AnimatedDiv>

        <div className="mt-10 md:mt-14">
          <div
            className="md:hidden"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <WorkshopCard workshop={content.workshops[activeIndex]} path={`${contentPath}.workshops.${activeIndex}`} heading={fitContent ? "p" : cardHeading} fitContent={fitContent} cardSize={cardSize} isActive />

            <div className="mt-5 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => goTo(activeIndex - 1)}
                aria-label={`Previous ${itemLabel}`}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D09947]/40 bg-black/60"
              >
                <ChevronLeft className="h-5 w-5 text-[#D09947]" />
              </button>

              <div className="flex items-center gap-2">
                {content.workshops.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => goTo(index)}
                    aria-label={`Go to ${itemLabel} ${index + 1}`}
                    className="h-1 rounded-full transition-all"
                    style={{
                      width: index === activeIndex ? "24px" : "12px",
                      background:
                        index === activeIndex ? "#D09947" : "#6B6561",
                    }}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => goTo(activeIndex + 1)}
                aria-label={`Next ${itemLabel}`}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D09947]/40 bg-black/60"
              >
                <ChevronRight className="h-5 w-5 text-[#D09947]" />
              </button>
            </div>
          </div>

          <div className="relative mt-8 hidden md:block">
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              aria-label={`Previous ${itemLabel}`}
              className="absolute left-0 top-[230px] z-40 hidden h-11 w-11 items-center justify-center rounded-lg border border-[#D09947]/40 bg-black/60 transition-colors hover:bg-[#D09947]/15 md:flex -translate-x-1/2"
            >
              <ChevronLeft className="h-5 w-5 text-[#D09947]" />
            </button>
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              aria-label={`Next ${itemLabel}`}
              className="absolute right-0 top-[230px] z-40 hidden h-11 w-11 items-center justify-center rounded-lg border border-[#D09947]/40 bg-black/60 transition-colors hover:bg-[#D09947]/15 md:flex translate-x-1/2"
            >
              <ChevronRight className="h-5 w-5 text-[#D09947]" />
            </button>

            <div
              className={`relative grid grid-cols-1 overflow-hidden touch-pan-y ${fitContent ? "pb-5" : "min-h-[510px]"}`}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {desktopSlides.map(({ key, index, diff }) => {
                const workshop = content.workshops[index];
                const layout = getCardLayout(diff);
                const isActive = diff === 0;
                const isAdjacent = Math.abs(diff) === 1;
                // Keep the offscreen copies for animation, with one heading per quality card.
                const isDuplicate = fitContent && diff === -2 && desktopSlides.some(
                  (slide) => slide.index === index && slide.diff === 2
                );
                const filter = isActive ? "brightness(1)" : "brightness(0.78)";
                // Translation percentages are relative to the slide's 52% width.
                const offsetX = (Number.parseFloat(layout.left) - 24) / 0.52;

                return (
                  <AnimatedDiv
                    key={key}
                    onClick={() => isAdjacent && goTo(index)}
                    role={isAdjacent ? "button" : undefined}
                    tabIndex={isAdjacent ? 0 : undefined}
                    onKeyDown={(event) => {
                      if (
                        isAdjacent &&
                        (event.key === "Enter" || event.key === " ")
                      ) {
                        event.preventDefault();
                        goTo(index);
                      }
                    }}
                    aria-label={isAdjacent ? `View ${workshop.title}` : undefined}
                    aria-hidden={fitContent && !isActive && !isAdjacent ? true : undefined}
                    className={`group relative col-start-1 row-start-1 min-w-0 self-stretch border-0 bg-transparent p-0 text-left ${fitContent ? "transition-[transform,opacity,filter] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none" : ""}`}
                    {...(animation && {
                      initial: false,
                      animate: layout,
                      transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                    })}
                    style={{
                      ...(!animation && {
                        left: "24%",
                        width: layout.width,
                        opacity: layout.opacity,
                        zIndex: layout.zIndex,
                        transform: `translate(${offsetX}%, ${layout.y}px) scale(${layout.scale})`,
                        filter,
                      }),
                      cursor: isAdjacent ? "pointer" : "default",
                      pointerEvents:
                        isActive || isAdjacent ? "auto" : "none",
                    }}
                  >
                    <WorkshopCard workshop={workshop} path={`${contentPath}.workshops.${index}`} heading={isDuplicate ? "p" : cardHeading} fitContent={fitContent} cardSize={cardSize} isActive={isActive} />
                  </AnimatedDiv>
                );
              })}
            </div>

            <div className="mt-3 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => goTo(activeIndex - 1)}
                aria-label={`Previous ${itemLabel}`}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D09947]/40 bg-black/60 md:hidden"
              >
                <ChevronLeft className="h-5 w-5 text-[#D09947]" />
              </button>

              <div className="flex items-center gap-2">
                {content.workshops.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => goTo(index)}
                    aria-label={`Go to ${itemLabel} ${index + 1}`}
                    className="h-1 rounded-full transition-all"
                    style={{
                      width: index === activeIndex ? "24px" : "12px",
                      background:
                        index === activeIndex ? "#D09947" : "#6B6561",
                    }}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => goTo(activeIndex + 1)}
                aria-label={`Next ${itemLabel}`}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D09947]/40 bg-black/60 md:hidden"
              >
                <ChevronRight className="h-5 w-5 text-[#D09947]" />
              </button>
            </div>
          </div>

          {content.automation && (
            <AnimatedParagraph
              {...(animation && { initial: { opacity: 0, y: 14 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } })}
              className="section-note mx-auto mt-10 max-w-5xl"
            >
              <EditableText path={`${contentPath}.automation`} defaultValue={content.automation} multiline />
            </AnimatedParagraph>
          )}
          {footer}
        </div>
      </div>
    </section>
  );
}
