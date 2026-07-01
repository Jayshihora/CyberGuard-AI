"use client";

/**
 * Button — Enterprise button component system.
 */
import { motion } from "framer-motion";
import type { ReactNode, ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "cyan" | "ghost" | "danger";
  size?: "sm" | "md" | "lg" | "xl";
  icon?: ReactNode;
  iconRight?: ReactNode;
  loading?: boolean;
  children?: ReactNode;
}

const variantBase: Record<string, React.CSSProperties> = {
  primary: {
    background: "linear-gradient(135deg, #00FF41, #00cc33)",
    color: "#0a0a0f",
    fontWeight: 700,
    boxShadow: "0 0 20px rgba(0,255,65,0.3)",
    border: "none",
  },
  secondary: {
    background: "rgba(255,255,255,0.06)",
    color: "#e2e2f0",
    border: "1px solid rgba(255,255,255,0.1)",
  },
  cyan: {
    background: "linear-gradient(135deg, #00D4FF, #00a8cc)",
    color: "#0a0a0f",
    fontWeight: 700,
    boxShadow: "0 0 20px rgba(0,212,255,0.3)",
    border: "none",
  },
  ghost: {
    background: "transparent",
    color: "rgba(255,255,255,0.5)",
    border: "none",
  },
  danger: {
    background: "rgba(239,68,68,0.15)",
    color: "#f87171",
    border: "1px solid rgba(239,68,68,0.3)",
  },
};

const sizeStyles: Record<string, React.CSSProperties> = {
  sm: { padding: "0.375rem 0.875rem", fontSize: "0.8125rem", borderRadius: "0.5rem" },
  md: { padding: "0.625rem 1.25rem", fontSize: "0.875rem", borderRadius: "0.75rem" },
  lg: { padding: "0.875rem 1.75rem", fontSize: "1rem", borderRadius: "0.875rem" },
  xl: { padding: "1rem 2rem", fontSize: "1.0625rem", borderRadius: "1rem" },
};

export function Button({
  variant = "secondary",
  size = "md",
  icon,
  iconRight,
  loading,
  children,
  disabled,
  style,
  className,
  ...props
}: ButtonProps) {
  return (
    <motion.button
      whileHover={!disabled && !loading ? { y: -1, scale: 1.01 } : undefined}
      whileTap={!disabled && !loading ? { scale: 0.98 } : undefined}
      transition={{ duration: 0.15 }}
      disabled={disabled || loading}
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "0.5rem",
        fontWeight: 600,
        cursor: disabled || loading ? "not-allowed" : "pointer",
        opacity: disabled ? 0.55 : 1,
        whiteSpace: "nowrap",
        userSelect: "none",
        fontFamily: "inherit",
        transition: "box-shadow 200ms ease",
        ...variantBase[variant],
        ...sizeStyles[size],
        ...style,
      }}
      {...(props as object)}
    >
      {loading ? (
        <span
          style={{
            width: 14,
            height: 14,
            border: "2px solid rgba(0,0,0,0.2)",
            borderTopColor: "currentColor",
            borderRadius: "50%",
            animation: "spin 0.7s linear infinite",
            flexShrink: 0,
          }}
        />
      ) : icon ? (
        <span style={{ flexShrink: 0, display: "flex" }}>{icon}</span>
      ) : null}
      {children}
      {iconRight && <span style={{ flexShrink: 0, display: "flex" }}>{iconRight}</span>}
    </motion.button>
  );
}
