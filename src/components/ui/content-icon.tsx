import type { LucideIcon } from "lucide-react";
import {
  Accessibility,
  BarChart,
  BatteryCharging,
  Bell,
  BellOff,
  EyeOff,
  Infinity as InfinityIcon,
  Layers,
  Lock,
  PhoneCall,
  ShieldCheck,
  WifiOff,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  accessibility: Accessibility,
  "bar-chart": BarChart,
  "battery-charging": BatteryCharging,
  bell: Bell,
  "bell-off": BellOff,
  "eye-off": EyeOff,
  infinity: InfinityIcon,
  layers: Layers,
  lock: Lock,
  "phone-call": PhoneCall,
  "shield-check": ShieldCheck,
  "wifi-off": WifiOff,
};

export function ContentIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = icons[name] ?? ShieldCheck;
  return <Icon className={className} aria-hidden="true" />;
}
