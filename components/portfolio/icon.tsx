import {
  Bot,
  Brain,
  Code,
  Cog,
  Cpu,
  Database,
  Eye,
  GraduationCap,
  Layers,
  Monitor,
  Shield,
  ShoppingCart,
  Trophy,
  Users,
  Wifi,
  Wrench,
  Zap,
} from "lucide-react"

export const ICONS = {
  bot: Bot,
  brain: Brain,
  code: Code,
  cog: Cog,
  cpu: Cpu,
  database: Database,
  eye: Eye,
  "graduation-cap": GraduationCap,
  layers: Layers,
  monitor: Monitor,
  shield: Shield,
  "shopping-cart": ShoppingCart,
  trophy: Trophy,
  users: Users,
  wifi: Wifi,
  wrench: Wrench,
  zap: Zap,
} as const

export type IconName = keyof typeof ICONS

export function Icon({ name, className }: { name: IconName; className?: string }) {
  const Component = ICONS[name]

  return <Component className={className} strokeWidth={1.75} aria-hidden="true" />
}
