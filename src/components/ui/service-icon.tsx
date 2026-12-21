import {
  Cloud,
  Code2,
  Gauge,
  Layers,
  Palette,
  Plug,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
} from "lucide-react";
import type { ServiceIconName } from "@/data/services";

const iconMap = {
  layers: Layers,
  code: Code2,
  smartphone: Smartphone,
  "shopping-bag": ShoppingBag,
  palette: Palette,
  sparkles: Sparkles,
  plug: Plug,
  cloud: Cloud,
  "shield-check": ShieldCheck,
  gauge: Gauge,
} as const;

export function ServiceIcon({
  name,
  className = "h-5 w-5",
}: {
  name: ServiceIconName;
  className?: string;
}) {
  const Icon = iconMap[name] ?? Code2;
  return <Icon className={className} aria-hidden="true" />;
}
