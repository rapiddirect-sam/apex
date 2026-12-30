import type { ReactNode } from "react";
import { EditableImage } from "@/components/cms";

export const MATERIAL_LABEL_STYLE = "mb-3.5 text-base font-semibold leading-[1.4] text-[#EEC569] md:text-[clamp(1rem,1.4vw,1.125rem)]";

export function MaterialGrades({ label, grades, children }: { label: string; grades: string[]; children?: ReactNode }) {
  return (
    <div>
      <p className={MATERIAL_LABEL_STYLE}>{label}</p>
      <ul className="flex flex-wrap gap-2">
        {grades.map((grade) => (
          <li key={grade} className="rounded-full border border-[#EEC569]/40 px-3 py-1.5 text-[13px] text-[#EEC569]">{grade}</li>
        ))}
      </ul>
      {children}
    </div>
  );
}

export function MaterialPanels<T extends { id: string; name: string; image: string; imageAlt?: string }>({
  materials,
  idPrefix,
  contentPath,
  groupLabel,
  titleSuffix,
  activeMaterial,
  setActiveMaterial,
  renderDetails,
}: {
  materials: T[];
  idPrefix: string;
  contentPath: string;
  groupLabel: string;
  titleSuffix?: string;
  activeMaterial: string;
  setActiveMaterial: (id: string) => void;
  renderDetails: (material: T, path: string) => ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
      <div role="group" aria-label={groupLabel} className="flex min-w-0 gap-2 overflow-x-auto pb-2 md:col-span-3 md:max-h-[400px] md:flex-col md:overflow-x-hidden md:overflow-y-auto md:pr-2 md:pb-0 md:[scrollbar-color:rgba(238,197,105,0.45)_transparent] md:[scrollbar-width:thin]">
        {materials.map((material) => (
          <button
            key={material.id}
            type="button"
            aria-pressed={activeMaterial === material.id}
            aria-controls={`${idPrefix}-material-panel-${material.id}`}
            onClick={() => setActiveMaterial(material.id)}
            className="shrink-0 whitespace-nowrap text-left transition-all duration-300 md:whitespace-normal"
            style={{
              padding: "14px 18px",
              borderRadius: "12px",
              fontSize: "14px",
              fontWeight: activeMaterial === material.id ? 600 : 500,
              background: activeMaterial === material.id ? "rgba(238,197,105,0.1)" : "transparent",
              border: activeMaterial === material.id ? "1px solid rgba(238,197,105,0.4)" : "1px solid rgba(255,255,255,0.1)",
              color: activeMaterial === material.id ? "#EEC569" : "#7A7A7C",
            }}
          >
            {material.name}
          </button>
        ))}
      </div>

      <div className="min-w-0 md:col-span-9">
        {materials.map((material) => {
          const { id: materialId, name, image, imageAlt } = material;
          const path = `${contentPath}.${materialId}`;

          return (
            <article
              key={materialId}
              id={`${idPrefix}-material-panel-${materialId}`}
              aria-labelledby={`${idPrefix}-material-heading-${materialId}`}
              hidden={activeMaterial !== materialId}
              className="rounded-2xl border border-[#EEC569]/20 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-6 md:p-9"
            >
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <div className="min-w-0 space-y-6">
                  <h3 id={`${idPrefix}-material-heading-${materialId}`} className="font-semibold text-white">{name}{titleSuffix}</h3>
                  {renderDetails(material, path)}
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl md:aspect-auto md:min-h-[280px]">
                  <EditableImage
                    path={`${path}.image`}
                    defaultSrc={image}
                    alt={imageAlt ?? name}
                    fill
                    sizes="(min-width: 1200px) 380px, (min-width: 768px) 45vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
