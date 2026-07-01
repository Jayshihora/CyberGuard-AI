"use client";

/**
 * GlassCard — Enterprise glassmorphism card component.
 * Used throughout all dashboard pages.
 */
import { motion } from "framer-motion";
import type { ReactNode, CSSProperties } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Left border accent color */
  accent?: "none" | "green" | "cyan" | "red" | "yellow" | "orange" | "purple";
  /** Hover lift + glow effect */
  hoverable?: boolean;
  /** Padding preset */
  padding?: "none" | "sm" | "md" | "lg";
  /** Animation delay for stagger */
  delay?: number;
  /** Header content rendered above children */
  header?: ReactNode;
  /** Whether to animate on mount */
  animate?: boolean;
  id?: string;
  onClick?: () => void;
}

const accentMap: Record<string, string> = {
  none: "transparent",
  green: "#00FF41",
  cyan: "#00D4FF",
  red: "#ff3333",
  yellow: "#ffc107",
  orange: "#f97316",
  purple: "#a855f7",
};

const paddingMap: Record<string, string> = {
  none: "0",
  sm: "0.875rem",
  md: "1.25rem",
  lg: "1.75rem",
};

export function GlassCard({
  children,
  className,
  style,
  accent = "none",
  hoverable = false,
  padding = "md",
  delay = 0,
  header,
  animate = true,
  id,
  onClick,
}: GlassCardProps) {
  const accentColor = accentMap[accent];
  const hasAccent = accent !== "none";

  const baseStyle: CSSProperties = {
    position: "relative",
    background: "rgba(17,17,24,0.8)",
    backdropFilter: "blur(16px)",
    WebkitBackdropFilter: "blur(16px)",
    border: `1px solid ${hasAccent ? `${accentColor}22` : "rgba(255,255,255,0.07)"}`,
    borderLeft: hasAccent ? `3px solid ${accentColor}` : undefined,
    borderRadius: 16,
    boxShadow: hasAccent
      ? `0 4px 24px rgba(0,0,0,0.3), 0 0 20px ${accentColor}08`
      : "0 4px 24px rgba(0,0,0,0.25)",
    overflow: "hidden",
    cursor: onClick ? "pointer" : undefined,
    ...style,
  };

  const content = (
    <>
      {header && (
        <div
          style={{
            padding: `${paddingMap[padding]} ${paddingMap[padding]} 0`,
            borderBottom: "1px solid rgba(255,255,255,0.05)",
            marginBottom: paddingMap[padding],
          }}
        >
          {header}
        </div>
      )}
      <div style={{ padding: header ? `0 ${paddingMap[padding]} ${paddingMap[padding]}` : paddingMap[padding] }}>
        {children}
      </div>
    </>
  );

  if (!animate) {
    return (
      <div id={id} className={className} style={baseStyle} onClick={onClick}>
        {content}
      </div>
    );
  }

  return (
    <motion.div
      id={id}
      className={className}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: "easeOut" }}
      whileHover={
        hoverable
          ? {
              y: -3,
              boxShadow: hasAccent
                ? `0 12px 40px rgba(0,0,0,0.4), 0 0 25px ${accentColor}18`
                : "0 12px 40px rgba(0,0,0,0.4), 0 0 20px rgba(0,255,65,0.06)",
            }
          : undefined
      }
      style={baseStyle}
      onClick={onClick}
    >
      {content}
    </motion.div>
  );
}

// ── Convenience card variants ────────────────────────────────────

/** Section header for cards — title + optional right content */
export function CardHeader({
  title,
  subtitle,
  right,
  icon,
  accent,
}: {
  title: string;
  subtitle?: string;
  right?: ReactNode;
  icon?: ReactNode;
  accent?: "green" | "cyan";
}) {
  const color = accent === "cyan" ? "#00D4FF" : "#00FF41";
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.75rem", marginBottom: "1rem" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", minWidth: 0 }}>
        {icon && (
          <span style={{ color, flexShrink: 0, display: "flex" }}>{icon}</span>
        )}
        <div style={{ minWidth: 0 }}>
          <h3 style={{ fontSize: "0.9375rem", fontWeight: 700, color: "#fff", lineHeight: 1.2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            {title}
          </h3>
          {subtitle && (
            <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.35)", marginTop: "0.125rem" }}>{subtitle}</p>
          )}
        </div>
      </div>
      {right && <div style={{ flexShrink: 0, display: "flex", alignItems: "center", gap: "0.5rem" }}>{right}</div>}
    </div>
  );
}

/** Inline divider for card sections */
export function CardDivider() {
  return <div style={{ height: 1, background: "rgba(255,255,255,0.05)", margin: "0.875rem 0" }} />;
}

/** Empty state for cards */
export function CardEmpty({ message = "No data available" }: { message?: string }) {
  return (
    <div style={{ padding: "2rem", textAlign: "center", color: "rgba(255,255,255,0.25)", fontSize: "0.875rem" }}>
      {message}
    </div>
  );
}
