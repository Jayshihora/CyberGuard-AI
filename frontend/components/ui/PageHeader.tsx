"use client";

/**
 * PageHeader — Consistent page title + subtitle header.
 * Used at the top of every dashboard page.
 */
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  /** Right-side action buttons / elements */
  actions?: React.ReactNode;
  className?: string;
  /** Decorative accent color for the title underline */
  accent?: "green" | "cyan";
}

export function PageHeader({
  title,
  subtitle,
  actions,
  className,
  accent = "green",
}: PageHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn("flex items-start justify-between gap-4 mb-8", className)}
    >
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
          {title}
          <span
            className={cn(
              "inline-block ml-1 h-1.5 w-8 rounded-full -mb-0.5 align-bottom",
              accent === "green" ? "bg-neon-green" : "bg-cyan"
            )}
          />
        </h1>
        {subtitle && (
          <p className="text-sm text-white/40 mt-1.5 max-w-xl">{subtitle}</p>
        )}
      </div>
      {actions && (
        <div className="flex items-center gap-3 flex-shrink-0">{actions}</div>
      )}
    </motion.div>
  );
}
