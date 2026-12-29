"use client";

interface FilterChipsProps<T extends string> {
  label: string;
  options: Array<{ value: T; count: number }>;
  active: T;
  onChange: (value: T) => void;
}

/**
 * A row of filter buttons with aria-pressed. On narrow screens the row
 * scrolls sideways and fades out at the right edge to show there is more.
 */
export function FilterChips<T extends string>({ label, options, active, onChange }: FilterChipsProps<T>) {
  return (
    <div
      aria-label={label}
      className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] max-md:pr-14 max-md:[mask-image:linear-gradient(to_right,#000_calc(100%-56px),transparent)] md:mx-0 md:flex-wrap md:px-0"
      role="group"
    >
      {options.map((option) => {
        const pressed = option.value === active;
        return (
          <button
            aria-pressed={pressed}
            className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-[8px] border px-3.5 text-[0.9375rem] font-medium transition-colors ${
              pressed ? "border-ink bg-ink text-ground" : "border-muted text-ink hover:border-ink"
            }`}
            key={option.value}
            onClick={() => onChange(option.value)}
            type="button"
          >
            {option.value}
            <span className={`font-mono text-[0.75rem] ${pressed ? "" : "text-muted"}`}>{option.count}</span>
          </button>
        );
      })}
    </div>
  );
}
