"use client";

/**
 * AlertItem — Enterprise security alert feed item.
 */
import { motion } from "framer-motion";
import type { ThreatLevel } from "./Badge";

interface AlertItemProps {
  id: string;
  title: string;
  description: string;
  severity: ThreatLevel;
  source: string;
  time: string;
  isRead?: boolean;
  index?: number;
}

const severityConfig: Record<ThreatLevel, { color: string; bg: string; dot: string }> = {
  critical: { color: "#ff6666", bg: "rgba(255,51,51,0.08)", dot: "#ff3333" },
  high:     { color: "#ff8533", bg: "rgba(255,107,0,0.08)", dot: "#ff6b00" },
  medium:   { color: "#ffc107", bg: "rgba(255,193,7,0.08)", dot: "#ffc107" },
  low:      { color: "#00D4FF", bg: "rgba(0,212,255,0.08)", dot: "#00D4FF" },
  info:     { color: "#9ca3af", bg: "rgba(107,114,128,0.08)", dot: "#6b7280" },
  none:     { color: "#9ca3af", bg: "rgba(107,114,128,0.08)", dot: "#6b7280" },
};

export function AlertItem({ title, description, severity, source, time, isRead = false, index = 0 }: AlertItemProps) {
  const cfg = severityConfig[severity] || severityConfig.none;

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      style={{
        padding: "0.75rem 1rem",
        borderRadius: 10,
        background: isRead ? "rgba(255,255,255,0.015)" : cfg.bg,
        border: "1px solid rgba(255,255,255,0.06)",
        position: "relative",
        overflow: "hidden",
        cursor: "pointer",
        transition: "background 150ms ease",
        opacity: isRead ? 0.65 : 1,
      }}
    >
      {/* Left severity bar */}
      <div
        style={{
          position: "absolute",
          left: 0, top: 0, bottom: 0,
          width: 3,
          borderRadius: "3px 0 0 3px",
          background: cfg.dot,
        }}
      />

      <div style={{ paddingLeft: "0.25rem" }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "0.5rem", marginBottom: "0.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            {/* Pulse dot for critical */}
            {severity === "critical" && !isRead && (
              <span
                style={{
                  display: "inline-block",
                  width: 6, height: 6,
                  borderRadius: "50%",
                  background: cfg.dot,
                  flexShrink: 0,
                  animation: "pulse-dot-red 1.5s ease-in-out infinite",
                }}
              />
            )}
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: "0.1rem 0.5rem",
                borderRadius: 9999,
                fontSize: "0.625rem",
                fontWeight: 700,
                letterSpacing: "0.04em",
                background: `${cfg.dot}22`,
                color: cfg.color,
                border: `1px solid ${cfg.dot}44`,
              }}
            >
              {severity.toUpperCase()}
            </span>
            <p style={{ fontSize: "0.8125rem", fontWeight: 600, color: "#e2e2f0", lineHeight: 1.3 }}>
              {title}
            </p>
          </div>
          <span style={{ fontSize: "0.6875rem", color: "rgba(255,255,255,0.3)", flexShrink: 0 }}>{time}</span>
        </div>
        <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.45)", lineHeight: 1.5, marginBottom: "0.25rem" }}>
          {description}
        </p>
        <p style={{ fontSize: "0.6875rem", color: "rgba(255,255,255,0.25)" }}>
          Source: {source}
        </p>
      </div>
    </motion.div>
  );
}
