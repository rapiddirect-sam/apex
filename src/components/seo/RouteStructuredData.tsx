"use client";

import { usePathname } from "next/navigation";
import { JsonLd } from "./JsonLd";
import { ALUMINUM_FEATURE_IMAGE, ALUMINUM_FEATURE_ALT } from "@/lib/aluminumPageImages";

const SITE_URL = "https://apexbatch.com";
const DESCRIPTION = "ApexBatch provides precision manufacturing services for custom metal and plastic parts, supporting prototype validation, pilot production, batch manufacturing, and repeat production";

const DESCRIPTIONS: Record<string, string> = {
  "/contact": "Contact ApexBatch for CNC machining, sheet metal, molding, die casting, extrusion and repeat production. Upload drawings and receive a response within 24 hours.",
  "/quality": "From material verification and first-article approval to in-process inspection, final release and traceability, ApexBatch plans quality control around your drawing.",
};

const IMAGES: Record<string, string> = {
  "/aluminum-cnc-machining": `${SITE_URL}${ALUMINUM_FEATURE_IMAGE}`,
  "/": "https://apex-batch-images.s3.us-east-1.amazonaws.com/home/1-homepage-banner.webp",
  "/cnc-machining": "https://apex-batch-images.s3.us-east-1.amazonaws.com/services/cnc-machining/1-custom-cnc-machining-services-banner.webp",
  "/cnc-milling": "https://apex-batch-images.s3.us-east-1.amazonaws.com/services/cnc-machining/1-custom-cnc-machining-services-banner.webp",
  "/die-casting": `${SITE_URL}/die-casting/custom-die-cast-threaded-housings.avif`,
  "/injection-molding": `${SITE_URL}/injection-molding/injection-molding-services-custom-plastic-parts-housings-transparent-components.avif`,
  "/plastic-injection-molding": `${SITE_URL}/injection-molding/complex-injection-molded-plastic-parts-with-inserts.avif`,
  "/insert-molding": "https://apex-batch-images.s3.us-east-1.amazonaws.com/services/injection-molding/1-plastic-injection-molding-manufacturer-banner.webp",
  "/overmolding": "https://apex-batch-images.s3.us-east-1.amazonaws.com/services/injection-molding/1-plastic-injection-molding-manufacturer-banner.webp",
  "/sheet-metal-fabrication": `${SITE_URL}/sheet-metal/apexbatch-sheet-metal-secondary-operations-factory.avif`,
  "/sheet-metal-bending": `${SITE_URL}/sheet-metal/cnc-press-brake-operator-control-sheet-metal-bending.webp`,
  "/aluminum-extrusion": `${SITE_URL}/images/services/aluminum-extrusion/custom-aluminum-extrusion-profiles-production.avif`,
  "/contact": `${SITE_URL}/contact/apexbatch-contact-brand-office-feature-image.jpg`,
  "/quality": `${SITE_URL}/quality/apexbatch-zeiss-cmm-quality-inspection-lab-with-two-operators.webp`,
};

const IMAGE_CAPTIONS: Record<string, string> = {
  "/aluminum-cnc-machining": ALUMINUM_FEATURE_ALT,
  "/contact": "ApexBatch office brand wall",
  "/aluminum-extrusion": "Custom aluminum extrusion profiles during production",
  "/quality": "ApexBatch ZEISS CMM quality inspection lab with two operators",
  "/sheet-metal-fabrication": "ApexBatch sheet metal secondary operations factory",
  "/sheet-metal-bending": "Operator controlling an AMADA CNC press brake for sheet metal bending",
  "/injection-molding": "Custom injection-molded plastic parts and housings",
  "/plastic-injection-molding": "Complex injection-molded plastic parts with inserts",
  "/die-casting": "Custom die-cast threaded housings",
};

const LABELS: Record<string, string> = {
  "/": "Home",
  "/blog": "Blog",
  "/about": "About ApexBatch",
  "/contact": "Contact Us",
  "/quality": "Quality Assurance",
  "/privacy-policy": "Privacy Policy",
  "/terms-and-conditions": "Terms and Conditions",
};

function label(path: string) {
  return LABELS[path] || path.split("/").filter(Boolean).map((part) => part.replace(/-/g, " ").replace(/\b\w/g, (character) => character.toUpperCase())).join(" ");
}

export function RouteStructuredData({
  primaryImage,
}: {
  primaryImage?: { pathname: string; src: string; alt: string };
} = {}) {
  const pathname = usePathname();
  if (!pathname || pathname.startsWith("/admin") || pathname.startsWith("/api") || pathname === "/q4-announcement-preview") return null;
  // These pages supply their resolved CMS image directly.
  if (primaryImage ? primaryImage.pathname !== pathname : ["/cnc-turning", "/laser-cutting"].includes(pathname)) return null;

  const url = `${SITE_URL}${pathname === "/" ? "" : pathname}`;
  const image = primaryImage?.src ?? IMAGES[pathname];
  const description = DESCRIPTIONS[pathname] || DESCRIPTION;
  const graph: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": pathname === "/contact" ? "ContactPage" : "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: label(pathname),
      description,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      ...(image ? { primaryImageOfPage: { "@id": `${url}#primaryimage` } } : {}),
    },
  ];

  if (image) {
    graph.push({
      "@context": "https://schema.org",
      "@type": "ImageObject",
      "@id": `${url}#primaryimage`,
      url: image,
      contentUrl: image,
      caption: primaryImage?.alt ?? (IMAGE_CAPTIONS[pathname] || label(pathname)),
      representativeOfPage: true,
    });
  }

  const parts = pathname.split("/").filter(Boolean);
  if (parts.length > 1 || (parts.length === 1 && !["about", "contact", "privacy-policy", "terms-and-conditions"].includes(parts[0]))) {
    graph.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        ...parts.map((part, index) => {
          const partPath = `/${parts.slice(0, index + 1).join("/")}`;
          return { "@type": "ListItem", position: index + 2, name: label(partPath), item: `${SITE_URL}${partPath}` };
        }),
      ],
    });
  }

  return <JsonLd data={graph} />;
}
