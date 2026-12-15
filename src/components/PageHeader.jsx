export default function PageHeader({ eyebrow, title, description, actions }) {
  return (
    <div className="border-b border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 sm:py-12 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          {eyebrow ? (
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-primary/85">{eyebrow}</p>
          ) : null}
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-[2.35rem] sm:leading-[1.1]">{title}</h1>
          {description ? (
            <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">{description}</p>
          ) : null}
        </div>
        {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
      </div>
    </div>
  );
}