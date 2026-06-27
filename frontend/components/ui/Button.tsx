"use client";

/**
 * Button — Reusable button component with multiple style variants.
 */
import { motion, HTMLMotionProps } from "framer-motion";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "cyan" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  className?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: [
    "bg-gradient-to-br from-neon-green-500 to-neon-green-600",
    "text-bg-base font-bold",
    "shadow-neon-green",
    "hover:shadow-[0_0_30px_rgba(0,255,65,0.5)]",
    "active:scale-95",
  ].join(" "),
  secondary: [
    "bg-white/5 border border-white/10",
    "text-white font-semibold",
    "hover:bg-white/10 hover:border-neon-green/30 hover:text-neon-green",
  ].join(" "),
  cyan: [
    "bg-gradient-to-br from-cyan-500 to-cyan-600",
    "text-bg-base font-bold",
    "shadow-neon-cyan",
    "hover:shadow-[0_0_30px_rgba(0,212,255,0.5)]",
  ].join(" "),
  ghost: [
    "bg-transparent text-white/60",
    "hover:bg-white/5 hover:text-white",
  ].join(" "),
  danger: [
    "bg-red-500/15 border border-red-500/30",
    "text-red-400 font-semibold",
    "hover:bg-red-500/25 hover:border-red-500/50",
  ].join(" "),
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-3.5 py-1.5 text-xs rounded-lg gap-1.5",
  md: "px-5 py-2.5 text-sm rounded-xl gap-2",
  lg: "px-6 py-3 text-base rounded-xl gap-2.5",
};

export function Button({
  children,
  variant = "secondary",
  size = "md",
  loading = false,
  icon,
  iconPosition = "left",
  className,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      disabled={disabled || loading}
      className={cn(
        "inline-flex items-center justify-center transition-all duration-200 font-semibold",
        "disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none",
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <>
          {icon && iconPosition === "left" && icon}
          {children}
          {icon && iconPosition === "right" && icon}
        </>
      )}
    </motion.button>
  );
}
