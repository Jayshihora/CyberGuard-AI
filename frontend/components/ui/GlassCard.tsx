"use client";

/**
 * GlassCard — Glassmorphism card container with optional hover effects.
 * The foundational card component for the SOC dashboard UI.
 */
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: React.ReactNode;
  /** Apply hover lift + neon border glow */
  hoverable?: boolean;
  /** Extra padding preset */
  padding?: "none" | "sm" | "md" | "lg";
  /** Highlight accent border color */
  accent?: "green" | "cyan" | "none";
  className?: string;
}

const paddingMap = {
  none: "",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export function GlassCard({
  children,
  hoverable = false,
  padding = "md",
  accent = "none",
  className,
  style,
  ...props
}: GlassCardProps) {
  const accentBorder =
    accent === "green"
      ? "rgba(0, 255, 65, 0.2)"
      : accent === "cyan"
      ? "rgba(0, 212, 255, 0.2)"
      : "rgba(255, 255, 255, 0.08)";

  return (
    <motion.div
      className={cn(
        "relative rounded-2xl",
        paddingMap[padding],
        hoverable && "cursor-pointer",
        className
      )}
      style={{
        background: "rgba(17, 17, 24, 0.7)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        border: `1px solid ${accentBorder}`,
        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.4)",
        ...style,
      }}
      whileHover={
        hoverable
          ? {
              y: -3,
              boxShadow:
                "0 8px 32px rgba(0,0,0,0.4), 0 0 20px rgba(0,255,65,0.1)",
            }
          : undefined
      }
      transition={hoverable ? { duration: 0.2 } : undefined}
      {...props}
    >
      {children}
    </motion.div>
  );
}
