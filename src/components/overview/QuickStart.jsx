import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

const STEPS = [
  {
    n: "01",
    title: "Prepare the host",
    body: "Load the binder module, install Docker and confirm your kernel can boot an Android container.",
    to: "/guide",
    cta: "Host checklist",
  },
  {
    n: "02",
    title: "Shape the device",
    body: "Pick the Android version, screen size, DPI, GPU mode and extras, then copy the launch command.",
    to: "/configure",
    cta: "Open configurator",
  },
  {
    n: "03",
    title: "Connect and drive it",
    body: "adb connect for automation, scrcpy for the screen, or tunnel it back to your laptop.",
    to: "/connect",
    cta: "Connection recipes",
  },
];

export default function QuickStart() {
  return (
    <div className="grid gap-3.5 md:grid-cols-3">
      {STEPS.map((step) => (
        <Link
          key={step.n}
          to={step.to}
          className="group relative overflow-hidden rounded-xl border border-border bg-card/60 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/[0.14] hover:bg-card"
        >
          <span className="font-mono text-[10px] tracking-[0.2em] text-primary/70">{step.n}</span>
          <h3 className="mt-3 text-[15px] font-medium tracking-tight">{step.title}</h3>
          <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{step.body}</p>
          <span className="mt-5 flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted-foreground transition-colors group-hover:text-primary">
            {step.cta}
            <ArrowUpRight className="h-3 w-3" />
          </span>
        </Link>
      ))}
    </div>
  );
}