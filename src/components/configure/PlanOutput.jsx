import { Loader2, Save } from "lucide-react";
import CommandBlock from "@/components/CommandBlock";
import { Button } from "@/components/ui/button";
import { imageName } from "@/lib/redroid";

export default function PlanOutput({ config, blocks, onSave, saving }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card/60 px-4 py-3">
        <div className="min-w-0">
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">image</p>
          <p className="mt-1 truncate font-mono text-[11.5px] text-foreground/90">{imageName(config)}</p>
        </div>
        <Button onClick={onSave} disabled={saving} size="sm" className="shrink-0 rounded-lg">
          {saving ? (
            <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
          ) : (
            <Save className="mr-1.5 h-3.5 w-3.5" />
          )}
          Save config
        </Button>
      </div>

      {blocks.map((block, index) => (
        <CommandBlock
          key={block.id}
          title={`${String(index + 1).padStart(2, "0")} · ${block.title}`}
          code={block.code}
          note={block.note}
        />
      ))}
    </div>
  );
}