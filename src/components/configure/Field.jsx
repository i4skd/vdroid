export default function Field({ label, hint, action, children }) {
  return (
    <div className="min-w-0">
      <div className="flex items-baseline justify-between gap-3">
        <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted-foreground">{label}</span>
        {action}
      </div>
      <div className="mt-2">{children}</div>
      {hint ? <p className="mt-2 text-[11.5px] leading-relaxed text-muted-foreground/80">{hint}</p> : null}
    </div>
  );
}