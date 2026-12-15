const CLUSTERS = [
  {
    id: "host",
    label: "Host & deployment",
    tone: "border-amber-300/20",
    labelTone: "text-amber-200/75",
    dot: "bg-amber-300/80",
    items: [
      { title: "Linux host kernel", meta: "binder · memfd" },
      { title: "Container runtime", meta: "Docker · Podman" },
      { title: "Kubernetes", meta: "deployment manifest" },
    ],
  },
  {
    id: "runtime",
    label: "Android runtime",
    tone: "border-sky-300/20",
    labelTone: "text-sky-200/75",
    dot: "bg-sky-300/80",
    items: [
      { title: "redroid instance", meta: "one container per device" },
      { title: "Boot configuration", meta: "size · dpi · fps" },
      { title: "Persistent /data", meta: "survives restarts" },
      { title: "GPU rendering", meta: "host or guest" },
      { title: "Network & proxy", meta: "dns · proxy" },
    ],
  },
  {
    id: "access",
    label: "Device access",
    tone: "border-emerald-300/20",
    labelTone: "text-emerald-200/75",
    dot: "bg-emerald-300/80",
    items: [
      { title: "ADB access", meta: "tcp 5555" },
      { title: "Screen client", meta: "scrcpy · screencap" },
    ],
  },
];

const OPTIONAL = [
  { title: "Native bridge", meta: "libndk_translation" },
  { title: "Google services", meta: "GApps · Play certification" },
  { title: "WebRTC streaming", meta: "planned upstream" },
];

export default function ArchitectureMap() {
  return (
    <div className="rise-2 mt-8 overflow-hidden rounded-2xl border border-border bg-[hsl(232_14%_5%)]">
      <div className="veil-dots px-5 py-8 sm:px-8 sm:py-10">
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-primary/25 bg-primary/[0.07] px-4 py-2">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            <span className="text-[13px] font-medium">Operator</span>
            <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted-foreground">
              you
            </span>
          </div>
        </div>

        <div className="mx-auto h-8 w-px bg-gradient-to-b from-primary/45 to-transparent" />

        <div className="grid gap-3.5 lg:grid-cols-3">
          {CLUSTERS.map((cluster) => (
            <section key={cluster.id} className={`rounded-xl border ${cluster.tone} bg-white/[0.015] p-3.5`}>
              <div className="mb-3 flex items-center gap-2 px-1">
                <span className={`h-1.5 w-1.5 rounded-full ${cluster.dot}`} />
                <h3
                  className={`font-mono text-[9.5px] uppercase tracking-[0.2em] ${cluster.labelTone}`}
                >
                  {cluster.label}
                </h3>
              </div>
              <div className="space-y-2">
                {cluster.items.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-lg border border-white/[0.06] bg-[hsl(232_14%_8%)] px-3 py-2.5 transition-colors hover:border-white/[0.12]"
                  >
                    <p className="text-[13px] font-medium leading-tight">{item.title}</p>
                    <p className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted-foreground">
                      {item.meta}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-3.5 rounded-xl border border-rose-300/20 bg-rose-400/[0.04] p-3.5">
          <div className="mb-3 flex items-center gap-2 px-1">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-300/80" />
            <h3 className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-rose-200/75">
              Optional capabilities
            </h3>
          </div>
          <div className="grid gap-2 sm:grid-cols-3">
            {OPTIONAL.map((item) => (
              <div
                key={item.title}
                className="rounded-lg border border-white/[0.06] bg-[hsl(232_14%_8%)] px-3 py-2.5"
              >
                <p className="text-[13px] font-medium leading-tight">{item.title}</p>
                <p className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted-foreground">
                  {item.meta}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}