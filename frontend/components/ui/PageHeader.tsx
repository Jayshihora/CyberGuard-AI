"use client";

/**
 * PageHeader — Enterprise page header component.
 */
import type { ReactNode } from "react";
import { motion } from "framer-motion";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  accent?: "green" | "cyan";
  breadcrumb?: string[];
}

export function PageHeader({
  title,
  subtitle,
  actions,
  accent = "green",
  breadcrumb,
}: PageHeaderProps) {
  const accentColor = accent === "green" ? "#00FF41" : "#00D4FF";

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      style={{ marginBottom: "1.75rem" }}
    >
      {breadcrumb && breadcrumb.length > 0 && (
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
          {breadcrumb.map((crumb, i) => (
            <span key={crumb} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              {i > 0 && <span style={{ color: "rgba(255,255,255,0.2)", fontSize: "0.75rem" }}>/</span>}
              <span style={{ fontSize: "0.75rem", color: i === breadcrumb.length - 1 ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.3)", fontWeight: 500 }}>
                {crumb}
              </span>
            </span>
          ))}
        </div>
      )}

      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap" }}>
        <div>
          {/* Accent line */}
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            marginBottom: "0.375rem",
          }}>
            <div style={{ width: 3, height: 18, borderRadius: 2, background: accentColor, boxShadow: `0 0 8px ${accentColor}` }} />
            <h1 style={{
              fontSize: "clamp(1.25rem, 2.5vw, 1.5rem)",
              fontWeight: 800,
              color: "#fff",
              letterSpacing: "-0.02em",
              lineHeight: 1.2,
            }}>
              {title}
            </h1>
          </div>
          {subtitle && (
            <p style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.45)", marginTop: "0.2rem" }}>
              {subtitle}
            </p>
          )}
        </div>

        {actions && (
          <div style={{ display: "flex", alignItems: "center", gap: "0.625rem", flexShrink: 0 }}>
            {actions}
          </div>
        )}
      </div>
    </motion.div>
  );
}
