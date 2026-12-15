import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowRight, Copy, Loader2, Trash2 } from "lucide-react";
import { toast } from "sonner";
import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { localStore } from "@/lib/local-store";
import { launchCommand, toConfig } from "@/lib/redroid";

export const Route = createFileRoute("/_app/instances")({
  head: () => ({
    meta: [
      { title: "Saved configs · Vdroid" },
      { name: "description", content: "Your saved redroid device configurations, ready to relaunch or reuse." },
    ],
  }),
  component: InstancesPage,
});

function copyText(text) {
  if (navigator.clipboard) {
    return navigator.clipboard.writeText(text);
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  document.execCommand("copy");
  area.remove();
  return Promise.resolve();
}

function InstancesPage() {
  const queryClient = useQueryClient();
  const [confirmId, setConfirmId] = useState(null);

  const query = useQuery({
    queryKey: ["instances"],
    queryFn: () => localStore.instances.list(),
  });

  const remove = useMutation({
    mutationFn: (id) => localStore.instances.delete(id),
    onSuccess: () => {
      setConfirmId(null);
      queryClient.invalidateQueries({ queryKey: ["instances"] });
      toast.success("Configuration deleted");
    },
    onError: () => toast.error("Could not delete this configuration"),
  });

  const records = query.data ?? [];

  return (
    <div>
      <PageHeader
        eyebrow="Saved configs"
        title="Your devices, on file."
        description="Each saved configuration regenerates its full command set: host prep, image build and launch."
        actions={
          <Button asChild className="rounded-lg">
            <Link to="/configure">
              New config
              <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
            </Link>
          </Button>
        }
      />

      <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8">
        {query.isLoading ? (
          <div className="flex items-center gap-2 text-[12.5px] text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" />
            Loading your configurations
          </div>
        ) : null}

        {!query.isLoading && records.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-card/30 px-6 py-14 text-center">
            <p className="text-[14px] font-medium">No saved configurations yet</p>
            <p className="mx-auto mt-2 max-w-sm text-[12.5px] leading-relaxed text-muted-foreground">
              Build a command set in the configurator and save it here, so you can relaunch the same device later
              without retyping the flags.
            </p>
            <Button asChild className="mt-5 rounded-lg">
              <Link to="/configure">Open the configurator</Link>
            </Button>
          </div>
        ) : null}

        <div className="grid gap-3 sm:grid-cols-2">
          {records.map((record) => {
            const config = toConfig(record);
            const extras = [
              config.gms ? "GApps" : null,
              config.armBridge ? "libndk" : null,
              config.memfd ? "memfd" : null,
            ].filter(Boolean);

            return (
              <article key={record.id} className="flex flex-col rounded-xl border border-border bg-card/50 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="truncate text-[14px] font-medium tracking-tight">{record.name}</h2>
                    <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted-foreground">
                      android {config.version} · {config.arch === "64only" ? "64-bit" : "full"} · {config.width}×
                      {config.height} · {config.dpi} dpi
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">
                    :{config.port}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  <span className="rounded-md bg-white/[0.05] px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-muted-foreground">
                    gpu {config.gpu}
                  </span>
                  <span className="rounded-md bg-white/[0.05] px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-muted-foreground">
                    {config.fps} fps
                  </span>
                  {extras.map((extra) => (
                    <span
                      key={extra}
                      className="rounded-md bg-primary/[0.1] px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-primary/90"
                    >
                      {extra}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-4">
                  <Button asChild size="sm" variant="outline" className="rounded-lg border-border bg-transparent">
                    <Link to="/configure" search={{ load: record.id }}>
                      Open
                    </Link>
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="rounded-lg text-muted-foreground hover:text-foreground"
                    onClick={() =>
                      copyText(launchCommand(config))
                        .then(() => toast.success("Launch command copied"))
                        .catch(() => toast.error("Could not copy the command"))
                    }
                  >
                    <Copy className="mr-1.5 h-3.5 w-3.5" />
                    Copy launch
                  </Button>

                  {confirmId === record.id ? (
                    <div className="ml-auto flex items-center gap-1.5">
                      <Button
                        size="sm"
                        variant="destructive"
                        className="rounded-lg"
                        disabled={remove.isPending}
                        onClick={() => remove.mutate(record.id)}
                      >
                        Delete
                      </Button>
                      <Button size="sm" variant="ghost" className="rounded-lg" onClick={() => setConfirmId(null)}>
                        Cancel
                      </Button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      aria-label="Delete configuration"
                      onClick={() => setConfirmId(record.id)}
                      className="ml-auto grid h-8 w-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-destructive"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}