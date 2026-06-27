"use client";

/**
 * AlertItem — Security alert row for the live threat feed.
 */
import { motion } from "framer-motion";
import { AlertTriangle, AlertCircle, Info, CheckCircle2, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThreatLevel } from "@/types";

interface AlertItemProps {
  title: string;
  description: string;
  severity: ThreatLevel;
  source: string;
  time: string;
  isRead?: boolean;
  index?: number;
}

const severityConfig: Record<
  ThreatLevel,
  { icon: React.ElementType; color: string; bg: string; border: string; label: string }
> = {
  critical: {
    icon: AlertTriangle,
    color: "text-red-400",
    bg: "bg-red-500/10",
    border: "border-red-500/20",
    label: "Critical",
  },
  high: {
    icon: AlertCircle,
    color: "text-orange-400",
    bg: "bg-orange-500/10",
    border: "border-orange-500/20",
    label: "High",
  },
  medium: {
    icon: AlertTriangle,
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
    border: "border-yellow-400/20",
    label: "Medium",
  },
  low: {
    icon: Info,
    color: "text-cyan",
    bg: "bg-cyan/10",
    border: "border-cyan/20",
    label: "Low",
  },
  info: {
    icon: CheckCircle2,
    color: "text-white/40",
    bg: "bg-white/5",
    border: "border-white/10",
    label: "Info",
  },
};

export function AlertItem({
  title,
  description,
  severity,
  source,
  time,
  isRead = false,
  index = 0,
}: AlertItemProps) {
  const config = severityConfig[severity];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.06, duration: 0.3 }}
      className={cn(
        "flex items-start gap-3 p-4 rounded-xl border transition-all duration-200",
        "hover:bg-white/[0.02] cursor-pointer",
        config.bg,
        config.border,
        !isRead && "border-l-2"
      )}
    >
      {/* Severity Icon */}
      <div className={cn("p-1.5 rounded-lg flex-shrink-0", config.bg)}>
        <Icon size={14} className={config.color} />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className={cn("text-sm font-semibold", isRead ? "text-white/60" : "text-white")}>
            {title}
          </p>
          {!isRead && (
            <span className="w-1.5 h-1.5 rounded-full bg-neon-green flex-shrink-0 animate-pulse" />
          )}
        </div>
        <p className="text-xs text-white/40 mt-0.5 truncate">{description}</p>
        <div className="flex items-center gap-2 mt-1.5">
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/5 text-white/40">
            {source}
          </span>
          <span className={cn("text-[11px] font-bold px-2 py-0.5 rounded-full", config.bg, config.color)}>
            {config.label}
          </span>
        </div>
      </div>

      {/* Time */}
      <div className="flex items-center gap-1 text-[10px] text-white/25 flex-shrink-0 mt-0.5">
        <Clock size={10} />
        {time}
      </div>
    </motion.div>
  );
}
