"use client";

/**
 * StatCard — Dashboard metric card showing a KPI with trend indicator.
 * Used on the main dashboard for key security metrics.
 */
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  change?: string;
  changeType?: "up" | "down" | "neutral";
  /** Lucide icon component */
  icon: React.ReactNode;
  color?: "green" | "cyan" | "red" | "yellow";
  description?: string;
  index?: number; // for stagger animation delay
}

const colorMap = {
  green: {
    iconBg: "bg-neon-green/10",
    iconColor: "text-neon-green",
    glow: "shadow-neon-green-sm",
    border: "border-neon-green/10",
  },
  cyan: {
    iconBg: "bg-cyan/10",
    iconColor: "text-cyan",
    glow: "shadow-neon-cyan-sm",
    border: "border-cyan/10",
  },
  red: {
    iconBg: "bg-red-500/10",
    iconColor: "text-red-400",
    glow: "",
    border: "border-red-500/10",
  },
  yellow: {
    iconBg: "bg-yellow-400/10",
    iconColor: "text-yellow-400",
    glow: "",
    border: "border-yellow-400/10",
  },
};

export function StatCard({
  label,
  value,
  change,
  changeType = "neutral",
  icon,
  color = "green",
  description,
  index = 0,
}: StatCardProps) {
  const colors = colorMap[color];

  const ChangeIcon =
    changeType === "up"
      ? TrendingUp
      : changeType === "down"
      ? TrendingDown
      : Minus;

  const changeColor =
    changeType === "up"
      ? "text-neon-green"
      : changeType === "down"
      ? "text-red-400"
      : "text-white/40";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4, ease: "easeOut" }}
      whileHover={{ y: -3 }}
      className={cn(
        "relative rounded-2xl border p-6 overflow-hidden",
        "bg-[rgba(17,17,24,0.7)] backdrop-blur-glass",
        "transition-all duration-300",
        colors.border,
        "hover:border-opacity-30",
        colors.glow && `hover:${colors.glow}`
      )}
    >
      {/* Background gradient accent */}
      <div
        className={cn(
          "absolute inset-0 opacity-[0.03] rounded-2xl",
          color === "green" && "bg-gradient-to-br from-neon-green to-transparent",
          color === "cyan" && "bg-gradient-to-br from-cyan to-transparent",
          color === "red" && "bg-gradient-to-br from-red-500 to-transparent",
          color === "yellow" && "bg-gradient-to-br from-yellow-400 to-transparent"
        )}
      />

      <div className="relative flex items-start justify-between">
        {/* Icon */}
        <div className={cn("p-2.5 rounded-xl", colors.iconBg)}>
          <div className={cn("w-5 h-5", colors.iconColor)}>{icon}</div>
        </div>

        {/* Change indicator */}
        {change && (
          <div className={cn("flex items-center gap-1 text-xs font-semibold", changeColor)}>
            <ChangeIcon className="w-3 h-3" />
            {change}
          </div>
        )}
      </div>

      {/* Value */}
      <div className="mt-4">
        <p className="text-3xl font-bold text-white tracking-tight">{value}</p>
        <p className="text-sm font-medium text-white/50 mt-1">{label}</p>
        {description && (
          <p className="text-xs text-white/30 mt-1">{description}</p>
        )}
      </div>
    </motion.div>
  );
}
