"use client";

/**
 * Badge — Enterprise severity & status badges.
 * ThreatBadge, StatusBadge, TypeBadge exports.
 */
import type { ReactNode } from "react";

export interface BadgeProps {
  children: ReactNode;
  variant?: "green" | "cyan" | "red" | "yellow" | "orange" | "purple" | "gray" | "new";
  dot?: boolean;
  className?: string;
}

const variantStyles: Record<string, React.CSSProperties> = {
  green:  { background: "rgba(0,255,65,0.12)",   color: "#00FF41", border: "1px solid rgba(0,255,65,0.25)" },
  cyan:   { background: "rgba(0,212,255,0.12)",  color: "#00D4FF", border: "1px solid rgba(0,212,255,0.25)" },
  red:    { background: "rgba(255,51,51,0.15)",  color: "#ff6666", border: "1px solid rgba(255,51,51,0.3)" },
  yellow: { background: "rgba(255,200,0,0.15)",  color: "#ffc800", border: "1px solid rgba(255,200,0,0.3)" },
  orange: { background: "rgba(255,107,0,0.15)",  color: "#ff8533", border: "1px solid rgba(255,107,0,0.3)" },
  purple: { background: "rgba(168,85,247,0.15)", color: "#c084fc", border: "1px solid rgba(168,85,247,0.3)" },
  gray:   { background: "rgba(255,255,255,0.07)",color: "rgba(255,255,255,0.45)", border: "1px solid rgba(255,255,255,0.1)" },
  new:    { background: "linear-gradient(135deg, rgba(0,255,65,0.2), rgba(0,212,255,0.2))", color: "#00FF41", border: "1px solid rgba(0,255,65,0.3)" },
};

export function Badge({ children, variant = "gray", dot = false, className }: BadgeProps) {
  return (
    <span
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.3rem",
        padding: "0.2rem 0.6rem",
        borderRadius: "9999px",
        fontSize: "0.6875rem",
        fontWeight: 700,
        letterSpacing: "0.02em",
        whiteSpace: "nowrap",
        ...variantStyles[variant],
      }}
    >
      {dot && (
        <span
          style={{
            display: "inline-block",
            width: "5px",
            height: "5px",
            borderRadius: "50%",
            background: "currentColor",
            animation: "pulse-dot 2s ease-in-out infinite",
          }}
        />
      )}
      {children}
    </span>
  );
}

// Threat level badge
export type ThreatLevel = "critical" | "high" | "medium" | "low" | "info" | "none";

export function ThreatBadge({ level }: { level: ThreatLevel }) {
  const map: Record<ThreatLevel, { variant: BadgeProps["variant"]; label: string }> = {
    critical: { variant: "red",    label: "CRITICAL" },
    high:     { variant: "orange", label: "HIGH" },
    medium:   { variant: "yellow", label: "MEDIUM" },
    low:      { variant: "cyan",   label: "LOW" },
    info:     { variant: "gray",   label: "INFO" },
    none:     { variant: "gray",   label: "NONE" },
  };
  const { variant, label } = map[level] || map.none;
  return <Badge variant={variant}>{label}</Badge>;
}

// Status badge (scan status)
export type ScanStatus = "running" | "completed" | "pending" | "failed" | "scheduled";

export function StatusBadge({ status }: { status: ScanStatus }) {
  const map: Record<ScanStatus, { variant: BadgeProps["variant"]; label: string; dot?: boolean }> = {
    running:   { variant: "cyan",   label: "RUNNING",   dot: true },
    completed: { variant: "green",  label: "COMPLETED" },
    pending:   { variant: "yellow", label: "PENDING" },
    failed:    { variant: "red",    label: "FAILED" },
    scheduled: { variant: "purple", label: "SCHEDULED" },
  };
  const { variant, label, dot } = map[status] || { variant: "gray", label: status.toUpperCase() };
  return <Badge variant={variant} dot={dot}>{label}</Badge>;
}

// CVSS score badge
export function CvssBadge({ score }: { score: number }) {
  const variant =
    score >= 9 ? "red" :
    score >= 7 ? "orange" :
    score >= 4 ? "yellow" : "green";
  return (
    <Badge variant={variant}>
      CVSS {score.toFixed(1)}
    </Badge>
  );
}
