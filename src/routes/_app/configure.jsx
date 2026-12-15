import { useEffect, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { RotateCcw } from "lucide-react";
import { toast } from "sonner";
import PageHeader from "@/components/PageHeader";
import ConfigForm from "@/components/configure/ConfigForm";
import PlanOutput from "@/components/configure/PlanOutput";
import { Button } from "@/components/ui/button";
import { localStore } from "@/lib/local-store";
import { DEFAULT_CONFIG, buildPlan, slug, supports64Only, toConfig, toRecord } from "@/lib/redroid";

export const Route = createFileRoute("/_app/configure")({
  validateSearch: (search) => ({ load: typeof search?.load === "string" ? search.load : undefined }),
  head: () => ({
    meta: [
      { title: "Configure · Vdroid" },
      { name: "description", content: "Build the exact redroid launch command for your Android version, display and GPU." },
    ],
  }),
  component: ConfigurePage,
});

function ConfigurePage() {
  const { load } = Route.useSearch();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [config, setConfig] = useState(DEFAULT_CONFIG);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!load) return undefined;
    let active = true;
    localStore.instances.get(load)
      .then((record) => {
        if (active && record) setConfig(toConfig(record));
      })
      .catch(() => {
        toast.error("That saved configuration could not be loaded");
      });
    return () => {
      active = false;
    };
  }, [load]);

  const update = (patch) => {
    setConfig((current) => {
      const next = { ...current, ...patch };
      if (!supports64Only(next.version)) next.arch = "full";
      if (patch.name !== undefined) {
        const previousAuto = `~/redroid/${slug(current.name)}-data`;
        if (!current.dataPath || current.dataPath === previousAuto) {
          next.dataPath = `~/redroid/${slug(next.name)}-data`;
        }
      }
      return next;
    });
  };

  const blocks = buildPlan(config);

  const save = async () => {
    if (!config.name.trim()) {
      toast.error("Give the instance a name first");
      return;
    }
    setSaving(true);
    try {
      await localStore.instances.create(toRecord(config));
      await queryClient.invalidateQueries({ queryKey: ["instances"] });
      toast.success("Configuration saved");
      if (load) navigate({ to: "/configure", search: {} });
    } catch (error) {
      toast.error("Could not save this configuration");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Configure"
        title="Shape your Android instance"
        description="Every choice below maps to a real boot property. The command set on the right is ready to paste into your Ubuntu host."
        actions={
          <Button
            variant="outline"
            className="rounded-lg border-border bg-transparent"
            onClick={() => setConfig(DEFAULT_CONFIG)}
          >
            <RotateCcw className="mr-1.5 h-3.5 w-3.5" />
            Reset
          </Button>
        }
      />

      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
        <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <ConfigForm config={config} update={update} />
          <div className="min-w-0 xl:sticky xl:top-5 xl:self-start">
            <PlanOutput config={config} blocks={blocks} onSave={save} saving={saving} />
          </div>
        </div>
      </div>
    </div>
  );
}