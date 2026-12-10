export interface PageMeta {
  id: string;
  pageSlug: string;
  metaTitle: string;
  metaDescription: string;
  updatedAt: Date;
}

export interface PageMetaInput {
  pageSlug: string;
  metaTitle: string;
  metaDescription: string;
}

// Default meta values for each page
export const DEFAULT_PAGE_META: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Precision Manufacturing for Prototypes & Production | ApexBatch",
    description: "ApexBatch provides precision CNC machining, sheet metal fabrication, molding, finishing and inspection for prototypes, pilot builds, low-volume runs and repeat production.",
  },
  "/about": {
    title: "About ApexBatch | Production Engineering & Scalable Manufacturing",
    description: "Learn how ApexBatch supports industrial customers with production engineering, scalable manufacturing resources, documented quality control and accountable project ownership—from pilot runs to repeat production.",
  },
  "/contact": {
    title: "Contact ApexBatch | Manufacturing Project Support",
    description: "Contact ApexBatch for CNC machining, sheet metal, molding, die casting, extrusion and repeat production. Upload drawings and receive a response within 24 hours.",
  },
  "/quality": {
    title: "Precision Quality Assurance & Inspection | ApexBatch",
    description: "From material verification and first-article approval to in-process inspection, final release and traceability, ApexBatch plans quality control around your drawing.",
  },
  "/cnc-machining": {
    title: "CNC Machining Services - ApexBatch Precision Manufacturing",
    description: "Professional CNC machining services including milling, turning, and multi-axis machining. High-precision parts for aerospace, automotive, medical, and more.",
  },
  "/cnc-milling": {
    title: "CNC Milling Services - ApexBatch Precision Manufacturing",
    description: "Professional CNC milling services for precision metal and plastic parts. 3-axis and 5-axis milling with tight tolerances for aerospace, automotive, medical, and more.",
  },
  "/cnc-turning": {
    title: "CNC Turning Services - ApexBatch Precision Manufacturing",
    description: "Professional CNC turning and lathe services for cylindrical precision parts. 2-axis, live-tool, and Swiss-type turning with tight tolerances for aerospace, automotive, medical, and more.",
  },
  "/aluminum-cnc-machining": {
    title: "Aluminum CNC Machining Services | Custom Aluminum Parts | ApexBatch",
    description: "Custom aluminum CNC machining in 6061, 7075, 2024 and more. 3–5-axis milling, precision turning, anodizing and quality inspection in Shenzhen, China.",
  },
  "/laser-cutting": {
    title: "Laser Cutting Services - ApexBatch Precision Manufacturing",
    description: "Professional fiber and CO2 laser cutting services for sheet metal parts. High-precision cutting for aluminum, stainless steel, and carbon steel with tight tolerances and fast turnaround.",
  },
  "/reviews": {
    title: "Customer Reviews - ApexBatch Client Testimonials",
    description: "Read what our clients say about ApexBatch's precision manufacturing services. Real testimonials from satisfied customers worldwide.",
  },
  "/blog": {
    title: "ApexBatch Blog - Manufacturing Insights & Updates",
    description: "Stay updated with the latest manufacturing insights, industry news, and technical articles from ApexBatch.",
  },
  "/injection-molding": {
    title: "Injection Molding Services for Custom Parts | ApexBatch",
    description: "Choose plastic injection molding, mold tooling, overmolding, or insert molding for custom parts with material, DFM, tooling, and production support.",
  },
  "/plastic-injection-molding": {
    title: "Plastic Injection Molding Services for Custom Parts | ApexBatch",
    description: "Custom plastic injection molding for parts with defined resin, tolerance, surface, and quality requirements. Review design, materials, finishes, and initial-part approval.",
  },
  "/injection-mold-tooling": {
    title: "Injection Mold Tooling for Custom Plastic Parts | ApexBatch",
    description: "Custom injection mold tooling with DFM review, P20 and S136 steel options, CNC and EDM machining, T1 samples, FAI, and mold-life planning.",
  },
  "/overmolding": {
    title: "Overmolding Services - ApexBatch Manufacturing",
    description: "Professional overmolding services for multi-material parts. Two-shot, insert, and elastomer overmolding with material compatibility review and bond strength control.",
  },
  "/insert-molding": {
    title: "Insert Molding Services - ApexBatch Manufacturing",
    description: "Professional insert molding services for functional plastic parts. Metal and threaded inserts molded in place with DFM review, tooling, validation, and traceable production.",
  },
  "/die-casting": {
    title: "Die Casting Services - ApexBatch Manufacturing",
    description: "High pressure and gravity die casting services for aluminum and zinc parts. Tight tolerances, complex geometries, and integrated post-machining & finishing.",
  },
  "/aluminum-extrusion": {
    title: "Custom Aluminum Extrusions | Profiles, CNC Machining & Finishing | ApexBatch",
    description: "Custom aluminum extrusion services for complex profiles and finished components. Support 6063, 6061 and 6060 alloys, profiles up to 300 × 200 mm, lengths up to 7 m, CNC machining, anodizing and powder coating.",
  },
  "/sheet-metal-fabrication": {
    title: "Custom Sheet Metal Fabrication Services | Prototype to Production",
    description: "Custom sheet metal fabrication for prototypes and production parts, including laser cutting, CNC bending, punching, welding, finishing, and assembly. Upload CAD files for DFM feedback and a detailed quote.",
  },
  "/sheet-metal-bending": {
    title: "Custom Sheet Metal Bending Services | CNC Press Brake Forming",
    description: "Custom sheet metal bending services for prototypes, low-volume orders, and repeat production. CNC press brake forming in steel, stainless steel, aluminum, copper, and brass.",
  },
  "/surface-finishing": {
    title: "Surface Finishing Services for Custom Parts | ApexBatch",
    description: "Custom surface finishing services for production parts. Compare surface treatments, processes and finishing options for corrosion, wear, appearance and function.",
  },
  "/materials": {
    title: "Manufacturing Materials for CNC, Molding & Sheet Metal | ApexBatch",
    description: "Explore metals, engineering plastics and sheet materials for CNC machining, injection molding and fabrication. Compare material options and request a project review.",
  },
  "/privacy-policy": {
    title: "Privacy Policy - ApexBatch",
    description: "ApexBatch privacy policy. Learn how we collect, use, and protect your personal information.",
  },
  "/terms-and-conditions": {
    title: "Terms & Conditions - ApexBatch",
    description: "ApexBatch terms and conditions for using our website and manufacturing services.",
  },
};
