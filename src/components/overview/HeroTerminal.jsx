const PROMPT = "text-primary/90";
const FLAG = "text-indigo-200/85";
const OUT = "text-muted-foreground";
const OK = "text-emerald-300/90";

function Line({ children, tone = OUT }) {
  return <div className={tone}>{children}</div>;
}

export default function HeroTerminal() {
  return (
    <div className="rise-2 relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-[28px] bg-primary/10 blur-3xl"
      />
      <div className="relative overflow-hidden rounded-2xl border border-border bg-[hsl(232_16%_5%)] shadow-[0_40px_120px_-60px_rgba(0,0,0,1)]">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-300/70" />
          </div>
          <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-muted-foreground">
            ubuntu · example
          </span>
        </div>

        <div className="overflow-x-auto px-4 py-4 font-mono text-[11.5px] leading-[1.85] sm:text-[12px]">
          <Line tone={PROMPT}>$ docker run -itd --privileged --name redroid-13 \</Line>
          <Line>
            {"    "}
            <span className={FLAG}>-v ~/redroid/13-data:/data</span> \
          </Line>
          <Line>
            {"    "}
            <span className={FLAG}>-p 127.0.0.1:5555:5555</span> \
          </Line>
          <Line>
            {"    "}
            <span className={FLAG}>--device /dev/dri</span> \
          </Line>
          <Line>
            {"    "}
            <span className="text-violet-200/80">redroid/redroid:13.0.0-latest</span> \
          </Line>
          <Line>
            {"    "}
            <span className={FLAG}>androidboot.redroid_width=1080</span> \
          </Line>
          <Line>
            {"    "}
            <span className={FLAG}>androidboot.redroid_dpi=420</span> \
          </Line>
          <Line>
            {"    "}
            <span className={FLAG}>androidboot.redroid_gpu_mode=host</span>
          </Line>
          <Line tone={OUT}>3f9a1c07d8b2e4…</Line>
          <div className="h-2" />
          <Line tone={PROMPT}>$ adb connect localhost:5555</Line>
          <Line tone={OK}>connected to localhost:5555</Line>
          <Line tone={PROMPT}>$ scrcpy -s localhost:5555</Line>
          <Line tone={OUT}>-- display 1080x2400 · 60 fps · audio off</Line>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-border px-4 py-3">
          <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted-foreground">
            adb tcp 5555
          </span>
          <span className="flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-emerald-300/80">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" /> device online
          </span>
        </div>
      </div>
    </div>
  );
}