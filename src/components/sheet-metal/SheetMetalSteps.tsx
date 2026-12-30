import { EditableText } from "@/components/cms";

export function SheetMetalSteps({ steps, path, className }: {
  steps: string[];
  path: string;
  className: string;
}) {
  return (
    <ol className={`grid grid-cols-1 gap-3 ${className}`}>
      {steps.map((step, index) => (
        <li key={step} className="flex min-h-[88px] items-center gap-4 border border-white/10 bg-[#292624]/70 px-5 py-4">
          <span className="shrink-0 text-xs font-semibold tracking-[0.14em] text-[#EEC569]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="text-[15px] font-medium leading-snug text-[#F4F1EC]">
            <EditableText path={`${path}.${index}`} defaultValue={step} />
          </span>
        </li>
      ))}
    </ol>
  );
}
