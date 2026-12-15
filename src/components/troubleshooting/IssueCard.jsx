import { useState } from "react";
import { ChevronDown } from "lucide-react";
import CommandBlock from "@/components/CommandBlock";
import { cn } from "@/lib/utils";

export default function IssueCard({ issue, defaultOpen }) {
  const [open, setOpen] = useState(Boolean(defaultOpen));

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card/40">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full items-start gap-3 px-4 py-3.5 text-left sm:px-5"
      >
        <span className="min-w-0 flex-1">
          <span className="block text-[14px] font-medium tracking-tight">{issue.title}</span>
          <span className="mt-0.5 block text-[12.5px] leading-relaxed text-muted-foreground">{issue.symptom}</span>
        </span>
        <ChevronDown
          className={cn(
            "mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform",
            open ? "rotate-180" : "",
          )}
        />
      </button>

      {open ? (
        <div className="space-y-3 border-t border-border px-4 pb-4 pt-4 sm:px-5">
          <p className="text-[12.5px] leading-relaxed text-muted-foreground">
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground/70">cause · </span>
            {issue.cause}
          </p>
          <CommandBlock title="fix" code={issue.code} note={issue.note} />
        </div>
      ) : null}
    </div>
  );
}