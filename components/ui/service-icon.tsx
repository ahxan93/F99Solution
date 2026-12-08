import {
  BarChart3,
  Code2,
  Filter,
  LayoutTemplate,
  Search,
  ShoppingCart,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIconName } from "@/data/services";

const icons: Record<ServiceIconName, LucideIcon> = {
  search: Search,
  layout: LayoutTemplate,
  code: Code2,
  workflow: Workflow,
  funnel: Filter,
  chart: BarChart3,
  cart: ShoppingCart,
};

export function ServiceIcon({ name, className }: { name: ServiceIconName; className?: string }) {
  const Icon = icons[name];
  return <Icon className={className} aria-hidden="true" />;
}
