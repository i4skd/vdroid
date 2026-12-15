import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import StepCard from "@/components/guide/StepCard";
import { useSetupProgress } from "@/hooks/useSetupProgress";
import { GUIDE_STEPS } from "@/lib/guideSteps";

export const Route = createFileRoute("/_app/guide")({
  head: () => ({
    meta: [
      { title: "Deploy guide · Vdroid" },
      { name: "description", content: "Step-by-step redroid deployment on Ubuntu: kernel modules, Docker, GPU, GApps, libndk and Kubernetes." },
    ],
  }),
  component: GuidePage,
});

function GuidePage() {
  const { completedCount, isDone, toggle } = useSetupProgress();
  const total = GUIDE_STEPS.length;
  const percent = Math.round((completedCount / total) * 100);

  return (
    <div>
      <PageHeader
        eyebrow="Deploy guide"
        title="From bare Ubuntu to a live Android device."
        description="Eleven steps in order. Mark each one as you go: the progress is saved to your account, so you can come back to it."
        actions={
          <Link
            to="/configure"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3.5 py-2 text-[12.5px] text-foreground transition-colors hover:border-white/25"
          >
            Build your command
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        }
      />

      <div className="mx-auto max-w-4xl px-5 py-8 sm:px-8">
        <div className="rounded-xl border border-border bg-card/50 p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted-foreground">
              setup progress
            </span>
            <span className="font-mono text-[10px] text-foreground/80">
              {completedCount} / {total}
            </span>
          </div>
          <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
            <div
              className="h-full rounded-full bg-primary transition-all duration-500"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {GUIDE_STEPS.map((step, index) => (
            <StepCard
              key={step.id}
              step={step}
              index={index}
              completed={isDone(step.id)}
              onToggle={() => toggle(step.id)}
              defaultOpen={index === 0}
            />
          ))}
        </div>

        <p className="mt-6 text-[12px] leading-relaxed text-muted-foreground">
          Commands follow the upstream redroid documentation and the redroid-script project. Image tags move; check
          the image page if a tag is rejected.
        </p>
      </div>
    </div>
  );
}