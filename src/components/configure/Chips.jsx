import { cn } from "@/lib/utils";

export default function Chips({ value, onChange, options, className, size = "md" }) {
  return (
    <div className={cn("flex flex-wrap gap-1.5", className)}>
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={cn(
              "rounded-lg border transition-colors",
              size === "sm" ? "px-2 py-1 text-[11px]" : "px-2.5 py-1.5 text-[12px]",
              active
                ? "border-primary/50 bg-primary/[0.13] text-foreground"
                : "border-border bg-white/[0.02] text-muted-foreground hover:border-white/[0.18] hover:text-foreground",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}