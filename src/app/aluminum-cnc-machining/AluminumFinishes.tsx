"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EditableText } from "@/components/cms";

const FINISHES = [
  { name: "As-Machined", description: "Standard Ra 3.2 μm; optional Ra 1.6 μm or Ra 0.4 μm", image: "/images/surface-finishing/base-preparation/surface-finishing-as-machined.webp" },
  { name: "Bead Blasting / Sand Blasting", description: "Uniform matte or frosted texture for bead-blasted aluminum parts", image: "/images/surface-finishing/base-preparation/surface-finishing-sand-blasting.webp" },
  { name: "Type II Anodizing", description: "Natural, black, blue, red and green options; matte, semi-gloss and glossy appearances", image: "/images/surface-finishing/aluminum-protection/surface-finishing-type-ii-anodizing.webp" },
  { name: "Type III Hard Anodizing", description: "Hard, wear-resistant oxide layer; typically dark gray, black or sealed natural", image: "/images/surface-finishing/aluminum-protection/surface-finishing-type-iii-hard-anodizing.webp" },
  { name: "PTFE-Sealed Hard Anodizing", description: "Natural and black options with PTFE sealing for improved surface lubricity", image: "/aluminum-cnc-machining/black-ptfe-sealed-hard-anodizing.avif" },
  { name: "Alodine / Chromate Conversion Coating", description: "Thin conversion film for corrosion protection, electrical contact or paint preparation; clear/natural and selected colours", image: "/images/surface-finishing/aluminum-protection/surface-finishing-alodine-chromate-conversion.webp" },
  { name: "Brushing / Polishing", description: "Controlled surface texture, directional grain and polished finishes", image: "/images/surface-finishing/base-preparation/surface-finishing-brushing.webp" },
  { name: "Powder Coating / Spray Painting", description: "Protective and decorative finishes for powder coating aluminum parts, with selected colours, textures and gloss levels.", image: "/images/surface-finishing/protective-coatings/surface-finishing-powder-coating.webp" },
];

// Preserve CMS field identities when changing the visual card order.
const ORDERED_FINISHES = [0, 2, 3, 1, 4, 5, 6, 7].map((index) => ({ finish: FINISHES[index], index }));

const PREPRODUCTION_CHECKS = [
  "Identify threads, bores, bearing seats and contact surfaces that may require masking.",
  "Specify whether drawing dimensions apply before or after anodizing.",
  "Account for coating build-up on functional surfaces.",
  "Define the required colour, gloss level and visible surfaces.",
  "Approve a reference sample when cosmetic consistency is important.",
];

export function AluminumFinishes() {
  return (
    <section className="bg-black py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <h2 className="service-section-title lg:text-center">
          <EditableText path="aluminumFinishes.headingPrefix" defaultValue="Surface Finishes for " />
          <span className="service-title-accent">
            <EditableText path="aluminumFinishes.headingHighlight" defaultValue="Aluminum CNC Parts" />
          </span>
        </h2>
        <p className="service-section-copy mt-6 lg:text-center lg:whitespace-nowrap">
          <EditableText path="aluminumFinishes.description" defaultValue="Choose a finish to meet your part's appearance, corrosion protection, wear resistance and dimensional requirements." multiline />
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {ORDERED_FINISHES.map(({ finish, index }) => (
            <article key={finish.name} className="rounded-xl border-2 border-[#D09947]/35 bg-[#1A1A1A] p-6 shadow-[0_14px_36px_rgba(0,0,0,0.45)] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#D09947] hover:shadow-[0_0_36px_rgba(208,153,71,0.3)]">
              <h3 className="mb-3 text-xl font-extrabold text-white">
                <EditableText path={`aluminumFinishes.items.${index}.name`} defaultValue={finish.name} />
              </h3>
              {finish.image ? (
                <div className="relative mb-6 h-[180px] overflow-hidden rounded-lg">
                  <Image src={finish.image} alt={finish.name} fill sizes="(min-width: 1200px) 311px, (min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw" className="object-cover" />
                </div>
              ) : null}
              <p className="border-t border-white/10 pt-4 text-sm leading-relaxed text-[#C5C6C9]">
                <EditableText path={`aluminumFinishes.items.${index}.description`} defaultValue={finish.description} multiline />
              </p>
            </article>
          ))}
        </div>
        <div className="mt-8 grid gap-6 lg:text-center">
        <p className="service-section-copy md:max-lg:max-w-[min(85%,48rem)] lg:mx-auto lg:max-w-4xl">
          <EditableText path="aluminumFinishes.additionalOptions" defaultValue="Additional options for compatible aluminum parts include nickel plating, electroless nickel, chrome plating, PVD coatings, laser engraving, silk-screen printing and UV printing." multiline />
        </p>

        <Link href="/surface-finishing" className="body-text-link body-text-link--dark group inline-flex items-center gap-2 justify-self-start text-sm lg:justify-self-center">
          <EditableText path="aluminumFinishes.cta" defaultValue="Explore Surface Finishing Services" />
          <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
        </div>

        <div className="mt-8 grid items-start gap-8 border-t border-white/25 pt-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-10 md:pt-10 md:max-lg:items-center lg:gap-12">
          <div className="order-2 w-full max-w-[448px] justify-self-start md:order-1">
            <div className="relative aspect-[568/379] overflow-hidden rounded-xl">
              <Image
                src="/aluminum-cnc-machining/custom-aluminum-machining-bracket-overview.webp"
                alt="CNC-machined aluminum bracket with mounting holes and raised structural features"
                fill
                sizes="(min-width: 1024px) 448px, (min-width: 768px) 50vw, (min-width: 496px) 448px, calc(100vw - 48px)"
                className="object-cover"
              />
            </div>
            <div className="mt-3 grid aspect-[504/232] grid-cols-[349fr_155fr] gap-3">
              <div className="relative min-w-0 overflow-hidden rounded-lg">
                <Image src="/aluminum-cnc-machining/custom-aluminum-machining-bracket-edge-detail.webp" alt="Close-up of the machined edge and surface of an aluminum bracket" fill sizes="(min-width: 1024px) 302px, (min-width: 768px) 33vw, 66vw" className="object-cover" />
              </div>
              <div className="relative min-w-0 overflow-hidden rounded-lg">
                <Image src="/aluminum-cnc-machining/custom-aluminum-machining-bracket-recess-detail.webp" alt="Close-up of a machined recess and internal edges on an aluminum bracket" fill sizes="(min-width: 1024px) 134px, (min-width: 768px) 15vw, 30vw" className="object-cover" />
              </div>
            </div>
          </div>

          <div className="order-1 min-w-0 md:order-2">
            <h3 className="service-subsection-title">
              <EditableText path="aluminumFinishes.dimensions.heading" defaultValue="Anodizing and Dimensional Control" />
            </h3>
            <p className="service-section-copy mt-6">
              <EditableText path="aluminumFinishes.dimensions.description" defaultValue="Anodizing forms an oxide layer on aluminum, affecting finished dimensions and surface appearance. This is particularly important for precision bores, threaded holes, bearing seats and mating interfaces." multiline />
            </p>
            <p className="mt-4 text-[15px] font-semibold leading-[1.75] text-[#EEC569]">
              <EditableText path="aluminumFinishes.dimensions.listHeading" defaultValue="Before production:" />
            </p>
            <ul className="mt-4 space-y-3">
              {PREPRODUCTION_CHECKS.map((check, index) => (
                <li key={check} className="service-section-copy flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EEC569]" />
                  <span><EditableText path={`aluminumFinishes.dimensions.checks.${index}`} defaultValue={check} multiline /></span>
                </li>
              ))}
            </ul>
            <p className="service-section-copy mt-4">
              <EditableText path="aluminumFinishes.dimensions.repeatOrders" defaultValue="For repeat orders, maintaining consistent alloy grades, surface preparation and finishing specifications helps control batch-to-batch appearance." multiline />
            </p>
          </div>
        </div>

        <div className="section-note mt-12 grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_auto] lg:gap-10">
          <div>
          <h3 className="text-xl font-semibold leading-snug text-[#EEC569]">
            <EditableText path="aluminumFinishes.colors.heading" defaultValue="Aluminum Anodized Colors" />
          </h3>
          <p className="service-section-copy mt-3">
            <EditableText path="aluminumFinishes.colors.description" defaultValue="Aluminum anodized colors and batch consistency are influenced by alloy grade, surface preparation and the anodizing process." multiline />
          </p>
          </div>
          <Link href="/contact" className="cta-primary group justify-self-start md:justify-self-end" rel="nofollow">
            <EditableText path="aluminumFinishes.colors.cta" defaultValue="Discuss Your Project" />
            <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

      </div>
    </section>
  );
}
