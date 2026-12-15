import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import CommandBlock from "@/components/CommandBlock";
import { cn } from "@/lib/utils";

export default function StepCard({ step, index, completed, onToggle, defaultOpen }) {
  const [open, setOpen] = useState(Boolean(defaultOpen));

  return (
    <section className="overflow-hidden rounded-xl border border-border bg-card/40">
      <div className="flex items-start gap-2 px-4 py-3.5 sm:px-5">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          className="flex min-w-0 flex-1 items-start gap-3 text-left"
        >
          <span
            className={cn(
              "mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md border font-mono text-[10px]",
              completed
                ? "border-emerald-300/40 bg-emerald-400/10 text-emerald-300"
                : "border-border text-muted-foreground",
            )}
          >
            {completed ? <Check className="h-3 w-3" /> : String(index + 1).padStart(2, "0")}
          </span>
          <span className="min-w-0">
            <span className="block text-[14px] font-medium tracking-tight">{step.title}</span>
            <span className="mt-0.5 block text-[12.5px] leading-relaxed text-muted-foreground">{step.summary}</span>
          </span>
          <ChevronDown
            className={cn(
              "ml-auto mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform",
              open ? "rotate-180" : "",
            )}
          />
        </button>
        <button
          type="button"
          onClick={onToggle}
          aria-label={completed ? "Mark step as not done" : "Mark step as done"}
          className={cn(
            "mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md border transition-colors",
            completed
              ? "border-emerald-300/40 bg-emerald-400/10 text-emerald-300"
              : "border-border text-muted-foreground hover:border-white/25 hover:text-foreground",
          )}
        >
          <Check className="h-3.5 w-3.5" />
        </button>
      </div>

      {open ? (
        <div className="space-y-3 border-t border-border px-4 pb-4 pt-4 sm:px-5">
          {step.blocks.map((block) => (
            <CommandBlock key={block.title} title={block.title} code={block.code} note={block.note} />
          ))}
          {step.notes?.length ? (
            <ul className="space-y-1.5 pt-1">
              {step.notes.map((note) => (
                <li key={note} className="flex gap-2 text-[12px] leading-relaxed text-muted-foreground">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary/60" />
                  {note}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}