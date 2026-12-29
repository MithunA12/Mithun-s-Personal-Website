import type { ReactNode } from "react";

export interface MetaItem {
  label: string;
  value: ReactNode;
}

interface MetaListProps {
  items: MetaItem[];
  /**
   * "rows": label/value rows (88px label column). "columns": label above
   * value, two per row on mobile and one column per item from md up.
   */
  layout?: "rows" | "columns";
  className?: string;
}

const columnCount: Record<number, string> = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-4",
};

export function MetaList({ items, layout = "rows", className = "" }: MetaListProps) {
  const asColumns = layout === "columns";

  return (
    <dl
      className={`border-t border-rule ${
        asColumns ? `grid grid-cols-2 gap-x-5 md:gap-x-6 ${columnCount[items.length] ?? "md:grid-cols-4"}` : ""
      } ${className}`}
    >
      {items.map((item) => (
        <div
          className={
            asColumns
              ? "border-b border-rule py-2.5 md:border-b-0 md:py-4"
              : "grid grid-cols-[88px_minmax(0,1fr)] gap-x-4 border-b border-rule py-2 md:py-2.5"
          }
          key={item.label}
        >
          <dt className="label pt-0.5">{item.label}</dt>
          <dd className={`text-[0.9375rem] leading-snug md:leading-normal ${asColumns ? "mt-1 md:mt-1.5" : ""}`}>
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
