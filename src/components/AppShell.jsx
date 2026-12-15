import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Smartphone, X } from "lucide-react";
import { NAV_ITEMS } from "@/components/NavItems";
import { cn } from "@/lib/utils";

function Brand({ onClick }) {
  return (
    <Link to="/" onClick={onClick} className="flex items-center gap-3">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-300 to-indigo-500 shadow-[0_12px_30px_-14px_rgba(167,139,250,0.9)]">
        <Smartphone className="h-4 w-4 text-[#0B0A12]" strokeWidth={2.4} />
      </span>
      <span className="leading-tight">
        <span className="block text-[15px] font-semibold tracking-tight">Vdroid</span>
        <span className="block font-mono text-[9.5px] uppercase tracking-[0.26em] text-muted-foreground">android cloud</span>
      </span>
    </Link>
  );
}

function NavList({ onNavigate }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <nav className="space-y-0.5">
      {NAV_ITEMS.map((item) => {
        const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
        const Icon = item.icon;
        return (
          <Link
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            className={cn(
              "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13.5px] transition-colors",
              active
                ? "bg-white/[0.06] text-foreground"
                : "text-muted-foreground hover:bg-white/[0.03] hover:text-foreground",
            )}
          >
            <Icon
              className={cn(
                "h-4 w-4 shrink-0 transition-colors",
                active ? "text-primary" : "text-muted-foreground/70 group-hover:text-foreground/80",
              )}
            />
            <span className="truncate">{item.label}</span>
            {active ? (
              <span className="absolute left-0 top-1/2 h-4 w-[2px] -translate-y-1/2 rounded-full bg-primary" />
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}

export default function AppShell({ children }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background lg:grid lg:grid-cols-[264px_1fr]">
      <aside className="sticky top-0 hidden h-screen flex-col border-r border-border bg-[hsl(232_14%_5%)] lg:flex">
        <div className="px-4 py-5">
          <Brand />
        </div>
        <div className="flex-1 overflow-y-auto px-2">
          <p className="px-3 pb-2 pt-4 font-mono text-[9.5px] uppercase tracking-[0.22em] text-muted-foreground/60">
            Workspace
          </p>
          <NavList />
        </div>
      </aside>

      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-border bg-background/85 px-4 backdrop-blur-xl lg:hidden">
          <Brand />
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted-foreground"
          >
            <Menu className="h-4 w-4" />
          </button>
        </header>

        <main className="min-w-0 flex-1">{children}</main>
      </div>

      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/65 backdrop-blur-sm"
          />
          <div className="absolute inset-y-0 left-0 flex w-[84%] max-w-xs flex-col border-r border-border bg-[hsl(232_14%_5%)]">
            <div className="flex items-center justify-between px-4 py-5">
              <Brand onClick={() => setOpen(false)} />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-2">
              <NavList onNavigate={() => setOpen(false)} />
            </div>
              </div>
        </div>
      ) : null}
    </div>
  );
}