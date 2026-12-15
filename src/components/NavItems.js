import { Boxes, LayoutGrid, LifeBuoy, ListChecks, MonitorSmartphone, SlidersHorizontal } from "lucide-react";

export const NAV_ITEMS = [
  { to: "/", label: "Overview", icon: LayoutGrid },
  { to: "/configure", label: "Configure", icon: SlidersHorizontal },
  { to: "/guide", label: "Deploy guide", icon: ListChecks },
  { to: "/connect", label: "Connect", icon: MonitorSmartphone },
  { to: "/troubleshooting", label: "Troubleshooting", icon: LifeBuoy },
  { to: "/instances", label: "Saved configs", icon: Boxes },
];