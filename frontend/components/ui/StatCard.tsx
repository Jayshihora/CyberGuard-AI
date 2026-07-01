"use client";

/**
 * StatCard — Enterprise KPI stat card with animated counter + mini sparkline.
 */
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

interface StatCardProps {
  label: string;
  value: string | number;
  change?: string;
  changeType?: "up" | "down" | "neutral";
  icon: ReactNode;
  color?: "green" | "cyan" | "red" | "yellow" | "orange" | "purple";
  description?: string;
  index?: number;
  sparkline?: number[];
}

const colorMap = {
  green: { bg: "rgba(0,255,65,0.1)", text: "#00FF41", border: "rgba(0,255,65,0.2)", glow: "0 0 20px rgba(0,255,65,0.15)" },
  cyan: { bg: "rgba(0,212,255,0.1)", text: "#00D4FF", border: "rgba(0,212,255,0.2)", glow: "0 0 20px rgba(0,212,255,0.15)" },
  red: { bg: "rgba(255,51,51,0.1)", text: "#ff6666", border: "rgba(255,51,51,0.2)", glow: "0 0 20px rgba(255,51,51,0.15)" },
  yellow: { bg: "rgba(255,193,7,0.1)", text: "#ffc107", border: "rgba(255,193,7,0.2)", glow: "0 0 20px rgba(255,193,7,0.15)" },
  orange: { bg: "rgba(249,115,22,0.1)", text: "#fb923c", border: "rgba(249,115,22,0.2)", glow: "0 0 20px rgba(249,115,22,0.15)" },
  purple: { bg: "rgba(168,85,247,0.1)", text: "#c084fc", border: "rgba(168,85,247,0.2)", glow: "0 0 20px rgba(168,85,247,0.15)" },
};

function MiniSparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const h = 32;
  const w = 80;
  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - ((v - min) / range) * h;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible" }}>
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ opacity: 0.8 }}
      />
      <circle
        cx={(data.length - 1) / (data.length - 1) * w}
        cy={h - ((data[data.length - 1] - min) / range) * h}
        r="2.5"
        fill={color}
      />
    </svg>
  );
}

export function StatCard({
  label,
  value,
  change,
  changeType = "neutral",
  icon,
  color = "green",
  description,
  index = 0,
  sparkline,
}: StatCardProps) {
  const c = colorMap[color];
  const isPositive = changeType === "up";
  const isNegative = changeType === "down";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4, ease: "easeOut" }}
      whileHover={{ y: -2, boxShadow: c.glow }}
      style={{
        background: "rgba(17,17,24,0.8)",
        border: `1px solid ${c.border}`,
        borderRadius: 16,
        padding: "1.25rem",
        boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
        cursor: "default",
        transition: "box-shadow 200ms ease",
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "0.875rem" }}>
        {/* Icon */}
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            background: c.bg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: c.text,
            flexShrink: 0,
          }}
        >
          {icon}
        </div>
        {/* Sparkline */}
        {sparkline && (
          <div style={{ opacity: 0.7 }}>
            <MiniSparkline data={sparkline} color={c.text} />
          </div>
        )}
      </div>

      {/* Value */}
      <div style={{ marginBottom: "0.25rem" }}>
        <span style={{ fontSize: "1.75rem", fontWeight: 800, color: "#fff", letterSpacing: "-0.02em", lineHeight: 1 }}>
          {value}
        </span>
      </div>

      {/* Label */}
      <p style={{ fontSize: "0.8125rem", fontWeight: 600, color: "rgba(255,255,255,0.5)", marginBottom: description || change ? "0.375rem" : 0 }}>
        {label}
      </p>

      {/* Change or description */}
      {(change || description) && (
        <p style={{
          fontSize: "0.75rem",
          color: change
            ? isPositive ? "#4ade80"
            : isNegative ? "#f87171"
            : "rgba(255,255,255,0.35)"
            : "rgba(255,255,255,0.35)",
        }}>
          {change || description}
        </p>
      )}
    </motion.div>
  );
}
