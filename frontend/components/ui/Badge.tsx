"use client";

/**
 * Badge — Status and label badge component.
 * Supports severity levels, scan statuses, and custom labels.
 */
import { cn } from "@/lib/utils";
import { ThreatLevel } from "@/types";

type BadgeVariant =
  | "green"
  | "cyan"
  | "red"
  | "yellow"
  | "orange"
  | "gray"
  | "ghost";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  dot?: boolean;
  className?: string;
}

const variantMap: Record<BadgeVariant, string> = {
  green: "bg-neon-green/15 text-neon-green border border-neon-green/30",
  cyan: "bg-cyan/15 text-cyan border border-cyan/30",
  red: "bg-red-500/15 text-red-400 border border-red-500/30",
  yellow: "bg-yellow-400/15 text-yellow-400 border border-yellow-400/30",
  orange: "bg-orange-400/15 text-orange-400 border border-orange-400/30",
  gray: "bg-white/10 text-white/60 border border-white/10",
  ghost: "text-white/50",
};

const dotMap: Record<BadgeVariant, string> = {
  green: "bg-neon-green shadow-[0_0_6px_rgba(0,255,65,0.8)]",
  cyan: "bg-cyan shadow-[0_0_6px_rgba(0,212,255,0.8)]",
  red: "bg-red-400",
  yellow: "bg-yellow-400",
  orange: "bg-orange-400",
  gray: "bg-white/40",
  ghost: "bg-white/20",
};

export function Badge({ children, variant = "gray", dot, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold",
        variantMap[variant],
        className
      )}
    >
      {dot && (
        <span
          className={cn("w-1.5 h-1.5 rounded-full flex-shrink-0", dotMap[variant])}
        />
      )}
      {children}
    </span>
  );
}

/**
 * ThreatBadge — Maps ThreatLevel enum values to appropriate Badge variants.
 */
export function ThreatBadge({ level }: { level: ThreatLevel }) {
  const map: Record<ThreatLevel, { variant: BadgeVariant; label: string }> = {
    critical: { variant: "red", label: "Critical" },
    high: { variant: "orange", label: "High" },
    medium: { variant: "yellow", label: "Medium" },
    low: { variant: "cyan", label: "Low" },
    info: { variant: "gray", label: "Info" },
  };
  const { variant, label } = map[level];
  return <Badge variant={variant} dot>{label}</Badge>;
}

/**
 * StatusBadge — Maps scan status to a Badge.
 */
export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { variant: BadgeVariant; label: string }> = {
    completed: { variant: "green", label: "Completed" },
    running: { variant: "cyan", label: "Running" },
    pending: { variant: "yellow", label: "Pending" },
    failed: { variant: "red", label: "Failed" },
  };
  const entry = map[status] ?? { variant: "gray" as BadgeVariant, label: status };
  return <Badge variant={entry.variant} dot>{entry.label}</Badge>;
}
