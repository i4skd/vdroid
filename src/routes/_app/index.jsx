import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Cpu, Layers, ShieldAlert, Smartphone, Terminal } from "lucide-react";
import ArchitectureMap from "@/components/overview/ArchitectureMap";
import HeroTerminal from "@/components/overview/HeroTerminal";
import QuickStart from "@/components/overview/QuickStart";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_app/")({
  head: () => ({
    meta: [
      { title: "Overview · Vdroid" },
      {
        name: "description",
        content: "Run Android as containers on your own Ubuntu host, then reach each device over adb and scrcpy.",
      },
    ],
  }),
  component: OverviewPage,
});

const FACTS = [
  { label: "Android", value: "8.1 → 16" },
  { label: "Rendering", value: "GPU · host/guest" },
  { label: "Access", value: "adb · scrcpy" },
];

const STRIP = [
  {
    icon: Layers,
    title: "One host, many phones",
    body: "Each container is an independent device with its own /data, ports and boot options.",
  },
  {
    icon: Cpu,
    title: "GPU or software",
    body: "Pass /dev/dri for hardware rendering, or fall back to SwiftShader for a pure CPU host.",
  },
  {
    icon: Smartphone,
    title: "Real device semantics",
    body: "Resolution, DPI, FPS and ARM translation are boot properties, not emulator settings.",
  },
];

function OverviewPage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-border">
        <div aria-hidden="true" className="veil-grid pointer-events-none absolute inset-0 opacity-50" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 -top-48 h-[460px] w-[460px] rounded-full bg-primary/10 blur-[130px]"
        />
        <div className="relative mx-auto grid max-w-6xl gap-14 px-5 py-14 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:py-20">
          <div className="rise">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white/[0.03] px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.22em] text-primary/90">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Android in cloud
            </span>
            <h1 className="text-balance mt-6 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.35rem]">
              Android, containerized on <span className="text-primary">your own</span> Linux host.
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
              Boot real Android versions as containers on Ubuntu, choose the screen size, DPI and GPU path, then
              reach each device with adb and scrcpy from your own computer. Built for automation, app testing and
              cloud gaming.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="rounded-xl">
                <Link to="/configure">
                  Build a launch command
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-xl border-border bg-transparent">
                <Link to="/guide">Read the deploy guide</Link>
              </Button>
            </div>
            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-border pt-6">
              {FACTS.map((fact) => (
                <div key={fact.label}>
                  <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
                    {fact.label}
                  </dt>
                  <dd className="mt-1.5 text-[13.5px] font-medium">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <HeroTerminal />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-3.5 md:grid-cols-3">
          {STRIP.map((item) => (
            <div key={item.title} className="rounded-xl border border-border bg-card/50 p-5">
              <item.icon className="h-4 w-4 text-primary/80" />
              <h2 className="mt-4 text-[14.5px] font-medium tracking-tight">{item.title}</h2>
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-14 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-primary/85">Architecture</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Four layers, one host.</h2>
            <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
              The kernel provides binder, the runtime provides Android, and a thin access layer gives you adb and a
              screen. Everything else is optional.
            </p>
          </div>
          <Link
            to="/guide"
            className="group inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-primary"
          >
            Deploy guide
            <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
        <ArchitectureMap />
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-14 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-primary/85">First run</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Three moves to a live device.</h2>
          </div>
          <Link
            to="/troubleshooting"
            className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-primary"
          >
            <Terminal className="h-3.5 w-3.5" />
            Something stuck?
          </Link>
        </div>
        <div className="mt-6">
          <QuickStart />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <div className="flex gap-4 rounded-xl border border-amber-300/20 bg-amber-400/[0.05] p-5">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-300/90" />
          <div>
            <h2 className="text-[14px] font-medium text-amber-100/90">Keep the adb port off the public internet</h2>
            <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
              adb grants full control of the device, and of the container it runs in. Bind it to localhost and reach
              it through an SSH tunnel, a VPN, or a firewall allowlist. Every command on this site defaults to a
              localhost binding for that reason.
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted-foreground">
            vdroid · self-hosted android
          </p>
          <div className="flex flex-wrap gap-5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted-foreground">
            <a
              href="https://github.com/remote-android/redroid-doc"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-foreground"
            >
              upstream docs
            </a>
            <a
              href="https://docs.docker.com/engine/install/ubuntu/"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-foreground"
            >
              docker install
            </a>
            <a
              href="https://github.com/Genymobile/scrcpy"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-foreground"
            >
              scrcpy
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}