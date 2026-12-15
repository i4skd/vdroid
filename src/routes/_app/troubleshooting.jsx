import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import IssueCard from "@/components/troubleshooting/IssueCard";
import { ISSUES } from "@/lib/issues";

export const Route = createFileRoute("/_app/troubleshooting")({
  head: () => ({
    meta: [
      { title: "Troubleshooting · Vdroid" },
      { name: "description", content: "Fixes for redroid containers that exit, adb offline errors, GPU flicker, Play certification and ARM apps." },
    ],
  }),
  component: TroubleshootingPage,
});

function TroubleshootingPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Troubleshooting"
        title="When the device will not boot."
        description="The ten failures that account for almost every redroid problem, each with the cause and the command that resolves it."
        actions={
          <Link
            to="/guide"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3.5 py-2 text-[12.5px] text-foreground transition-colors hover:border-white/25"
          >
            Back to the guide
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        }
      />

      <div className="mx-auto max-w-4xl px-5 py-8 sm:px-8">
        <div className="space-y-3">
          {ISSUES.map((issue, index) => (
            <IssueCard key={issue.id} issue={issue} defaultOpen={index === 0} />
          ))}
        </div>

        <div className="mt-8 rounded-xl border border-border bg-card/40 p-4">
          <h2 className="text-[13px] font-medium tracking-tight">Collect debug blobs before you dig deeper</h2>
          <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">
            Upstream ships a collector that gathers logs, properties and device state in one archive.
          </p>
          <pre className="mt-3 overflow-x-auto rounded-lg border border-border bg-[#08090D] px-3.5 py-3 font-mono text-[11.5px] text-foreground/90">
            <code>curl -fsSL https://raw.githubusercontent.com/remote-android/redroid-doc/master/debug.sh | sudo bash -s -- redroid-13</code>
          </pre>
        </div>
      </div>
    </div>
  );
}