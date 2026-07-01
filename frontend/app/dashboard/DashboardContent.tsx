"use client";

/**
 * CyberGuard AI — Enterprise SOC Dashboard
 * Phase 2B: Microsoft Defender XDR / CrowdStrike Falcon inspired layout.
 * All data is realistic demo data — no backend calls.
 */

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertTriangle, Shield, Server, Activity, Bot, ChevronRight,
  Clock, Copy, Check, TrendingUp, TrendingDown, Eye, Zap,
  Globe, Network, FileText, RefreshCw, Filter, MoreHorizontal,
  Wifi, Database, Cpu, Lock, AlertCircle, CheckCircle2,
  ArrowUpRight, ArrowDownRight, Target, Radar, Flame,
  ShieldAlert, ShieldCheck, Users, BarChart3, Layers,
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar,
  LineChart, Line, Legend, RadialBarChart, RadialBar,
} from "recharts";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { cn } from "@/lib/utils";

// ═══════════════════════════════════════════════════════════════════
// COLOUR / STYLE TOKENS
// ═══════════════════════════════════════════════════════════════════
const C = {
  neon:     "#00FF41",
  cyan:     "#00D4FF",
  red:      "#ff3333",
  orange:   "#f97316",
  yellow:   "#fbbf24",
  purple:   "#a855f7",
  bg:       "#0a0a0f",
  surface:  "#111118",
  elevated: "#1a1a28",
  card:     "#13131f",
  border:   "rgba(255,255,255,0.07)",
};

// ═══════════════════════════════════════════════════════════════════
// DEMO DATA
// ═══════════════════════════════════════════════════════════════════

const threatTimelineData = [
  { day: "Mon 24", critical: 4,  high: 11, medium: 19, resolved: 28 },
  { day: "Tue 25", critical: 7,  high: 18, medium: 24, resolved: 41 },
  { day: "Wed 26", critical: 12, high: 23, medium: 31, resolved: 52 },
  { day: "Thu 27", critical: 5,  high: 14, medium: 22, resolved: 35 },
  { day: "Fri 28", critical: 9,  high: 21, medium: 38, resolved: 58 },
  { day: "Sat 29", critical: 2,  high: 8,  medium: 15, resolved: 22 },
  { day: "Sun 30", critical: 3,  high: 10, medium: 14, resolved: 21 },
];

const vulnTrendData = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  critical: Math.floor(8  + Math.sin(i * 0.4) * 4  + Math.random() * 3),
  high:     Math.floor(22 + Math.sin(i * 0.3) * 8  + Math.random() * 5),
  medium:   Math.floor(45 + Math.cos(i * 0.2) * 10 + Math.random() * 8),
}));

const assetData = [
  { name: "Servers",     value: 847,  pct: 38, color: C.neon    },
  { name: "Workstations",value: 1243, pct: 30, color: C.cyan    },
  { name: "Network",     value: 312,  pct: 18, color: C.yellow  },
  { name: "Cloud",       value: 445,  pct: 14, color: C.purple  },
];

const vulnDistData = [
  { name: "Critical", count: 12, color: C.red    },
  { name: "High",     count: 31, color: C.orange },
  { name: "Medium",   count: 48, color: C.yellow },
  { name: "Low",      count: 67, color: C.cyan   },
  { name: "Info",     count: 94, color: "#6b7280" },
];

const heatmapData: { hour: string; days: number[] }[] = (() => {
  const hours = ["00","02","04","06","08","10","12","14","16","18","20","22"];
  return hours.map(h => ({
    hour: h + ":00",
    days: Array.from({ length: 7 }, () => Math.floor(Math.random() * 10)),
  }));
})();

const MITRE_TACTICS = [
  { name: "Initial Access",       id: "TA0001", detected: 3,  active: true  },
  { name: "Execution",            id: "TA0002", detected: 5,  active: true  },
  { name: "Persistence",          id: "TA0003", detected: 2,  active: false },
  { name: "Priv. Escalation",     id: "TA0004", detected: 4,  active: true  },
  { name: "Defense Evasion",      id: "TA0005", detected: 7,  active: true  },
  { name: "Credential Access",    id: "TA0006", detected: 2,  active: false },
  { name: "Discovery",            id: "TA0007", detected: 6,  active: true  },
  { name: "Lateral Movement",     id: "TA0008", detected: 1,  active: true  },
  { name: "Collection",           id: "TA0009", detected: 3,  active: false },
  { name: "Exfiltration",         id: "TA0010", detected: 1,  active: false },
  { name: "C&C",                  id: "TA0011", detected: 4,  active: true  },
  { name: "Impact",               id: "TA0012", detected: 2,  active: false },
];

const THREAT_FEED = [
  { id: "1", sev: "critical", title: "Outbound C2 Traffic",   src: "192.168.1.105", dest: "45.33.32.156:4444",  time: "2m ago",  proto: "TCP" },
  { id: "2", sev: "high",     title: "SSH Brute Force",       src: "203.0.113.42",  dest: "10.0.1.15:22",       time: "11m ago", proto: "SSH" },
  { id: "3", sev: "high",     title: "Port Scan Detected",    src: "45.33.32.156",  dest: "192.168.0.0/24",     time: "23m ago", proto: "TCP" },
  { id: "4", sev: "medium",   title: "Expired SSL Cert",      src: "api.corp.local",dest: "—",                  time: "1h ago",  proto: "TLS" },
  { id: "5", sev: "medium",   title: "Suspicious PowerShell", src: "WIN-DC01",      dest: "—",                  time: "2h ago",  proto: "RPC" },
  { id: "6", sev: "low",      title: "New Network Device",    src: "10.0.0.87",     dest: "—",                  time: "3h ago",  proto: "ARP" },
];

const CVES = [
  { id: "CVE-2024-3400",  score: 10.0, sev: "critical", product: "PAN-OS",         desc: "GlobalProtect RCE via command injection",       affected: 3 },
  { id: "CVE-2024-21762", score: 9.8,  sev: "critical", product: "Fortinet VPN",   desc: "SSL VPN out-of-bounds write RCE",               affected: 1 },
  { id: "CVE-2024-1708",  score: 8.8,  sev: "high",     product: "ConnectWise",    desc: "ScreenConnect path traversal",                  affected: 0 },
  { id: "CVE-2024-0519",  score: 8.8,  sev: "high",     product: "Chrome V8",      desc: "Type confusion allows arbitrary code exec",     affected: 127 },
  { id: "CVE-2024-6387",  score: 8.1,  sev: "high",     product: "OpenSSH",        desc: "regreSSHion: unauthenticated RCE",               affected: 12 },
];

const ACTIVITY = [
  { id: "1", type: "scan",    color: C.neon,   icon: "scan",    text: "Network scan completed: 192.168.1.0/24",    sub: "6 hosts, 1,284 ports",           time: "5m ago"  },
  { id: "2", type: "alert",   color: C.red,    icon: "alert",   text: "Critical alert: C2 traffic detected",       sub: "Incident #INC-0047 created",      time: "12m ago" },
  { id: "3", type: "report",  color: C.cyan,   icon: "report",  text: "Report generated: Weekly Executive Summary",sub: "PDF exported, 24 pages",          time: "1h ago"  },
  { id: "4", type: "cve",     color: C.yellow, icon: "cve",     text: "CVE-2024-3400 added to watchlist",          sub: "CVSS 10.0 — 3 assets affected",   time: "2h ago"  },
  { id: "5", type: "scan",    color: C.neon,   icon: "scan",    text: "Web scan: app.corp.com — completed",        sub: "97 findings: 3 critical",         time: "3h ago"  },
  { id: "6", type: "patch",   color: C.purple, icon: "patch",   text: "Patch deployed: Windows Update KB5034441", sub: "45 workstations updated",         time: "5h ago"  },
  { id: "7", type: "user",    color: "#6b7280", icon: "user",   text: "Admin login from new location",             sub: "Tokyo, JP — flagged for review",  time: "6h ago"  },
];

const AI_RECS = [
  { id: "1", prio: "critical", title: "Patch CVE-2024-3400 Immediately", body: "3 PAN-OS hosts are vulnerable. Unauthenticated RCE with CVSS 10. Estimated exposure window: 48h.", action: "View Affected Hosts" },
  { id: "2", prio: "high",     title: "Enable MFA on Privileged Accounts", body: "15 admin accounts lack MFA. SSH brute-force from 203.0.113.42 is actively targeting these accounts.", action: "Configure MFA" },
  { id: "3", prio: "high",     title: "Isolate Host 192.168.1.105",        body: "Active C2 beacon detected on port 4444. Behaviour matches Cobalt Strike watermark #1359.", action: "Isolate Host" },
  { id: "4", prio: "medium",   title: "Review Outbound Firewall Rules",    body: "Port 4444 and 8443 showing anomalous outbound traffic. Add explicit deny rules.", action: "Open Firewall Policy" },
];

const ACTIVE_SCANS = [
  { id: "1", target: "192.168.1.0/24",  type: "Network",     pct: 73, status: "running" },
  { id: "2", target: "app.corp.com",    type: "Web App",     pct: 45, status: "running" },
  { id: "3", target: "10.0.0.0/16",    type: "Vuln Scan",   pct: 12, status: "running" },
];

// ═══════════════════════════════════════════════════════════════════
// UTILITY HELPERS
// ═══════════════════════════════════════════════════════════════════

function sevColor(s: string): string {
  return s === "critical" ? C.red : s === "high" ? C.orange : s === "medium" ? C.yellow : s === "low" ? C.cyan : "#6b7280";
}
function sevBg(s: string): string {
  return s === "critical" ? "rgba(255,51,51,0.12)" : s === "high" ? "rgba(249,115,22,0.12)" : s === "medium" ? "rgba(251,191,36,0.12)" : s === "low" ? "rgba(0,212,255,0.12)" : "rgba(107,114,128,0.12)";
}
function sevLabel(s: string): string { return s.toUpperCase(); }

// ═══════════════════════════════════════════════════════════════════
// MICRO-COMPONENTS
// ═══════════════════════════════════════════════════════════════════

function SectionTitle({ title, sub, right }: { title: string; sub?: string; right?: React.ReactNode }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
      <div>
        <h3 style={{ fontSize: "0.9375rem", fontWeight: 700, color: "#fff", lineHeight: 1 }}>{title}</h3>
        {sub && <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.35)", marginTop: "0.2rem" }}>{sub}</p>}
      </div>
      {right && <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>{right}</div>}
    </div>
  );
}

function Card({ children, style, accent, hoverable = false, delay = 0 }: {
  children: React.ReactNode; style?: React.CSSProperties;
  accent?: string; hoverable?: boolean; delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: "easeOut" }}
      whileHover={hoverable ? { y: -2, boxShadow: `0 12px 40px rgba(0,0,0,0.5)` } : undefined}
      style={{
        background: C.card,
        border: `1px solid ${accent ? `${accent}22` : C.border}`,
        borderLeft: accent ? `3px solid ${accent}` : undefined,
        borderRadius: 14,
        boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
        overflow: "hidden",
        ...style,
      }}
    >
      {children}
    </motion.div>
  );
}

function Pill({ text, color }: { text: string; color: string }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", padding: "0.175rem 0.55rem",
      borderRadius: 999, fontSize: "0.625rem", fontWeight: 700, letterSpacing: "0.04em",
      background: `${color}1a`, color, border: `1px solid ${color}33`,
    }}>{text}</span>
  );
}

function PulsingDot({ color = C.red }: { color?: string }) {
  return (
    <span style={{ position: "relative", display: "inline-flex", width: 8, height: 8, flexShrink: 0 }}>
      <span style={{ position: "absolute", inset: 0, borderRadius: "50%", background: color, opacity: 0.4, animation: "ping-slow 1.5s ease-out infinite" }} />
      <span style={{ width: 8, height: 8, borderRadius: "50%", background: color, boxShadow: `0 0 6px ${color}` }} />
    </span>
  );
}

// ── SVG Risk Gauge ───────────────────────────────────────────────
function RiskGaugeSVG({ score }: { score: number }) {
  const R = 72;
  const cx = 90, cy = 90;
  const startAngle = -210; // degrees
  const totalSweep = 240;
  const sweep = (score / 100) * totalSweep;

  function polarToXY(angleDeg: number, r: number) {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  }
  function arc(startDeg: number, endDeg: number, r: number) {
    const s = polarToXY(startDeg, r);
    const e = polarToXY(endDeg, r);
    const large = endDeg - startDeg > 180 ? 1 : 0;
    return `M ${s.x} ${s.y} A ${r} ${r} 0 ${large} 1 ${e.x} ${e.y}`;
  }

  const arcColor = score < 30 ? C.neon : score < 60 ? C.yellow : score < 80 ? C.orange : C.red;
  const riskLabel = score < 30 ? "LOW" : score < 60 ? "MEDIUM" : score < 80 ? "HIGH" : "CRITICAL";

  return (
    <svg width={180} height={160} viewBox="0 0 180 160">
      {/* Background arc */}
      <path d={arc(startAngle, startAngle + totalSweep, R)} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={10} strokeLinecap="round" />
      {/* Coloured arc */}
      <motion.path
        d={arc(startAngle, startAngle + sweep, R)}
        fill="none" stroke={arcColor} strokeWidth={10} strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        style={{ filter: `drop-shadow(0 0 6px ${arcColor})` }}
      />
      {/* Score text */}
      <text x={cx} y={cy - 4} textAnchor="middle" dominantBaseline="middle"
        style={{ fill: "#fff", fontSize: 28, fontWeight: 800, fontFamily: "Inter" }}>
        {score}
      </text>
      <text x={cx} y={cy + 20} textAnchor="middle"
        style={{ fill: arcColor, fontSize: 9, fontWeight: 700, letterSpacing: 2, fontFamily: "Inter" }}>
        {riskLabel} RISK
      </text>
      <text x={cx} y={cy + 36} textAnchor="middle"
        style={{ fill: "rgba(255,255,255,0.3)", fontSize: 8, fontFamily: "Inter" }}>
        Overall Score
      </text>
      {/* Zone markers */}
      {[0, 30, 60, 80, 100].map((v) => {
        const a = startAngle + (v / 100) * totalSweep;
        const outer = polarToXY(a, R + 6);
        const inner = polarToXY(a, R - 6);
        return <line key={v} x1={inner.x} y1={inner.y} x2={outer.x} y2={outer.y}
          stroke="rgba(255,255,255,0.15)" strokeWidth={1} />;
      })}
    </svg>
  );
}

// ── Animated Progress Bar ────────────────────────────────────────
function AnimBar({ value, color, label, showVal = true }: { value: number; color: string; label?: string; showVal?: boolean }) {
  return (
    <div>
      {(label || showVal) && (
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.3rem" }}>
          {label && <span style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.5)" }}>{label}</span>}
          {showVal && <span style={{ fontSize: "0.75rem", fontWeight: 700, color }}>{value}%</span>}
        </div>
      )}
      <div style={{ height: 5, borderRadius: 999, background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{ height: "100%", borderRadius: 999, background: color, boxShadow: `0 0 8px ${color}55` }}
        />
      </div>
    </div>
  );
}

// ── Custom Recharts Tooltip ──────────────────────────────────────
function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: { name: string; value: number; color: string }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "#1a1a28", border: `1px solid ${C.border}`, borderRadius: 10, padding: "0.625rem 0.875rem", boxShadow: "0 8px 32px rgba(0,0,0,0.5)" }}>
      <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.5)", marginBottom: "0.375rem" }}>{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ fontSize: "0.8125rem", fontWeight: 600, color: p.color }}>
          {p.name}: <span style={{ color: "#fff" }}>{p.value}</span>
        </p>
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// SECTION COMPONENTS
// ═══════════════════════════════════════════════════════════════════

// ── 1. KPI CARDS ─────────────────────────────────────────────────
function KpiRow() {
  const kpis = [
    { label: "Risk Score",       value: "72",    unit: "/100", change: "+4",   up: true,  color: C.red,    icon: <ShieldAlert size={18}/>, sub: "HIGH – requires attention",     spark: [42,55,48,61,58,65,72] },
    { label: "Active Threats",   value: "14",    unit: "",     change: "+3",   up: true,  color: C.red,    icon: <Flame size={18}/>,      sub: "3 critical, 8 high, 3 medium",  spark: [6,9,11,8,14,12,14] },
    { label: "Assets Protected", value: "2,847", unit: "",     change: "+24",  up: true,  color: C.neon,   icon: <Server size={18}/>,     sub: "99.2% monitored",               spark: [2780,2800,2810,2823,2835,2841,2847] },
    { label: "Scans Today",      value: "128",   unit: "",     change: "+24%", up: true,  color: C.cyan,   icon: <Radar size={18}/>,      sub: "3 currently running",            spark: [80,95,88,110,104,120,128] },
    { label: "Vulnerabilities",  value: "252",   unit: "",     change: "−18",  up: false, color: C.yellow, icon: <AlertCircle size={18}/>, sub: "12 critical, 31 high",          spark: [310,298,285,274,268,260,252] },
    { label: "MTTR",             value: "4.2",   unit: "h",    change: "−0.8h",up: false, color: C.purple, icon: <Clock size={18}/>,      sub: "Mean time to remediate",         spark: [6.1,5.8,5.4,5.1,4.9,4.5,4.2] },
  ];

  function MiniSpark({ data, color }: { data: number[]; color: string }) {
    const max = Math.max(...data), min = Math.min(...data), r = max - min || 1;
    const W = 72, H = 28;
    const pts = data.map((v, i) => `${(i / (data.length - 1)) * W},${H - ((v - min) / r) * H}`).join(" ");
    const lastX = W, lastY = H - ((data[data.length - 1] - min) / r) * H;
    return (
      <svg width={W} height={H} style={{ overflow: "visible" }}>
        <polyline points={pts} fill="none" stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" opacity={0.75} />
        <circle cx={lastX} cy={lastY} r={2.5} fill={color} />
      </svg>
    );
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: "0.875rem" }}>
      {kpis.map((k, i) => (
        <Card key={k.label} delay={i * 0.06} hoverable accent={k.color}
          style={{ padding: "20px 24px" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "0.625rem" }}>
            <div style={{ width: 36, height: 36, borderRadius: 9, background: `${k.color}18`, display: "flex", alignItems: "center", justifyContent: "center", color: k.color, flexShrink: 0 }}>
              {k.icon}
            </div>
            <MiniSpark data={k.spark} color={k.color} />
          </div>
          <div style={{ fontSize: "1.625rem", fontWeight: 800, color: "#fff", lineHeight: 1, letterSpacing: "-0.02em" }}>
            {k.value}<span style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.4)", marginLeft: 2 }}>{k.unit}</span>
          </div>
          <div style={{ fontSize: "0.78rem", fontWeight: 600, color: "rgba(255,255,255,0.5)", marginTop: "0.25rem" }}>{k.label}</div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.3rem", marginTop: "0.4rem" }}>
            {k.up ? <TrendingUp size={10} color={k.color} /> : <TrendingDown size={10} color={C.neon} />}
            <span style={{ fontSize: "0.6875rem", color: k.up ? k.color : C.neon, fontWeight: 600 }}>{k.change}</span>
            <span style={{ fontSize: "0.6875rem", color: "rgba(255,255,255,0.25)" }}>vs yesterday</span>
          </div>
        </Card>
      ))}
    </div>
  );
}

// ── 2. THREAT TIMELINE + RISK GAUGE ─────────────────────────────
function ThreatTimeline() {
  const [view, setView] = useState<"area"|"bar">("area");
  return (
    <Card delay={0.15} style={{ padding: 28 }}>
      <SectionTitle
        title="Threat Activity — 7 Days"
        sub="Daily breakdown by severity"
        right={
          <div style={{ display: "flex", gap: "0.375rem" }}>
            {(["area","bar"] as const).map(v => (
              <button key={v} onClick={() => setView(v)}
                style={{ padding: "0.3rem 0.65rem", borderRadius: 7, fontSize: "0.75rem", fontWeight: 600, cursor: "pointer", transition: "all 150ms",
                  background: view === v ? `${C.neon}18` : "rgba(255,255,255,0.04)",
                  color: view === v ? C.neon : "rgba(255,255,255,0.4)",
                  border: `1px solid ${view === v ? `${C.neon}35` : "rgba(255,255,255,0.08)"}` }}>
                {v.charAt(0).toUpperCase() + v.slice(1)}
              </button>
            ))}
          </div>
        }
      />
      <ResponsiveContainer width="100%" height={200}>
        {view === "area" ? (
          <AreaChart data={threatTimelineData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="gCrit" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={C.red}    stopOpacity={0.25}/><stop offset="95%" stopColor={C.red}    stopOpacity={0}/></linearGradient>
              <linearGradient id="gHigh" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={C.orange} stopOpacity={0.2} /><stop offset="95%" stopColor={C.orange} stopOpacity={0}/></linearGradient>
              <linearGradient id="gRes"  x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={C.neon}   stopOpacity={0.15}/><stop offset="95%" stopColor={C.neon}   stopOpacity={0}/></linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis dataKey="day" tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
            <Area type="monotone" dataKey="critical" name="Critical" stroke={C.red}    fill="url(#gCrit)" strokeWidth={2}/>
            <Area type="monotone" dataKey="high"     name="High"     stroke={C.orange} fill="url(#gHigh)" strokeWidth={2}/>
            <Area type="monotone" dataKey="resolved" name="Resolved" stroke={C.neon}   fill="url(#gRes)"  strokeWidth={2}/>
          </AreaChart>
        ) : (
          <BarChart data={threatTimelineData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
            <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis dataKey="day" tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false}/>
            <YAxis tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false}/>
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
            <Bar dataKey="critical" name="Critical" fill={C.red}    radius={[3,3,0,0]}/>
            <Bar dataKey="high"     name="High"     fill={C.orange} radius={[3,3,0,0]}/>
            <Bar dataKey="resolved" name="Resolved" fill={C.neon}   radius={[3,3,0,0]}/>
          </BarChart>
        )}
      </ResponsiveContainer>
    </Card>
  );
}

// ── 3. RISK GAUGE CARD ───────────────────────────────────────────
function RiskPanel() {
  const metrics = [
    { label: "Open Vulnerabilities", val: "252",   color: C.red    },
    { label: "Failed Auth Attempts", val: "1,427", color: C.orange },
    { label: "Exposed Open Ports",   val: "1,284", color: C.yellow },
    { label: "Unpatched Assets",     val: "34",    color: C.purple },
  ];
  return (
    <Card delay={0.18} style={{ padding: 28 }}>
      <SectionTitle title="Security Score" sub="72 / 100 — HIGH RISK" />
      <div style={{ display: "flex", justifyContent: "center" }}>
        <RiskGaugeSVG score={72} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginTop: "0.25rem" }}>
        {metrics.map(m => (
          <div key={m.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.45rem 0.625rem", borderRadius: 8, background: "rgba(255,255,255,0.025)" }}>
            <span style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.45)" }}>{m.label}</span>
            <span style={{ fontSize: "0.8125rem", fontWeight: 700, color: m.color }}>{m.val}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

// ── 4. LIVE THREAT FEED ──────────────────────────────────────────
function ThreatFeed() {
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? THREAT_FEED : THREAT_FEED.filter(t => t.sev === filter);
  return (
    <Card delay={0.22} style={{ padding: 28 }}>
      <SectionTitle
        title="Live Threat Feed"
        right={
          <div style={{ display: "flex", alignItems: "center", gap: "0.375rem" }}>
            <PulsingDot color={C.red} />
            <span style={{ fontSize: "0.6875rem", color: "rgba(255,255,255,0.3)" }}>LIVE</span>
          </div>
        }
      />
      {/* Quick filters */}
      <div style={{ display: "flex", gap: "0.375rem", marginBottom: "0.75rem", flexWrap: "wrap" }}>
        {["all","critical","high","medium","low"].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            style={{ padding: "0.2rem 0.6rem", borderRadius: 999, fontSize: "0.625rem", fontWeight: 700, cursor: "pointer", transition: "all 150ms",
              background: filter === f ? `${sevColor(f === "all" ? "neon" : f)}18` : "rgba(255,255,255,0.04)",
              color: filter === f ? (f === "all" ? C.neon : sevColor(f)) : "rgba(255,255,255,0.35)",
              border: `1px solid ${filter === f ? (f === "all" ? `${C.neon}33` : `${sevColor(f)}33`) : "rgba(255,255,255,0.08)"}` }}>
            {f.toUpperCase()}
          </button>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", overflowY: "auto", maxHeight: 280 }}>
        <AnimatePresence mode="popLayout">
          {filtered.map((t, i) => (
            <motion.div key={t.id} layout initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 8 }} transition={{ delay: i * 0.04 }}
              style={{ padding: "0.625rem 0.75rem", borderRadius: 9, background: "rgba(255,255,255,0.025)",
                borderLeft: `3px solid ${sevColor(t.sev)}`, cursor: "pointer", transition: "background 150ms" }}
              whileHover={{ background: "rgba(255,255,255,0.045)" }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "0.5rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flex: 1, minWidth: 0 }}>
                  {t.sev === "critical" && <PulsingDot color={C.red} />}
                  <Pill text={sevLabel(t.sev)} color={sevColor(t.sev)} />
                  <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "#e2e2f0", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{t.title}</span>
                </div>
                <span style={{ fontSize: "0.6875rem", color: "rgba(255,255,255,0.25)", flexShrink: 0 }}>{t.time}</span>
              </div>
              <div style={{ marginTop: "0.25rem", display: "flex", gap: "0.75rem" }}>
                <span style={{ fontSize: "0.6875rem", color: "rgba(255,255,255,0.35)", fontFamily: "monospace" }}>
                  {t.src} → {t.dest}
                </span>
                <Pill text={t.proto} color="rgba(255,255,255,0.3)" />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </Card>
  );
}

// ── 5. MITRE ATT&CK PREVIEW ─────────────────────────────────────
function MitrePanel() {
  const [hovered, setHovered] = useState<string | null>(null);
  const activeCount = MITRE_TACTICS.filter(t => t.active).length;
  return (
    <Card delay={0.26} style={{ padding: 28 }}>
      <SectionTitle
        title="MITRE ATT&CK"
        sub={`${activeCount} of 12 tactics with active detections`}
        right={
          <button style={{ display: "flex", alignItems: "center", gap: "0.3rem", fontSize: "0.75rem", fontWeight: 600, color: C.cyan, background: "none", border: "none", cursor: "pointer" }}>
            Full Matrix <ChevronRight size={12} />
          </button>
        }
      />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "0.375rem" }}>
        {MITRE_TACTICS.map(t => (
          <motion.div key={t.id} whileHover={{ scale: 1.04 }} onHoverStart={() => setHovered(t.id)} onHoverEnd={() => setHovered(null)}
            style={{ padding: "0.45rem 0.5rem", borderRadius: 7, cursor: "pointer", transition: "all 150ms",
              background: t.active ? "rgba(255,51,51,0.1)" : "rgba(255,255,255,0.03)",
              border: `1px solid ${t.active ? "rgba(255,51,51,0.25)" : "rgba(255,255,255,0.07)"}`,
              boxShadow: t.active ? "0 0 12px rgba(255,51,51,0.1)" : "none" }}>
            <p style={{ fontSize: "0.6rem", fontWeight: 600, color: t.active ? C.red : "rgba(255,255,255,0.35)", lineHeight: 1.3, marginBottom: "0.25rem", textTransform: "uppercase", letterSpacing: "0.02em" }}>{t.name}</p>
            <div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
              {t.active && <PulsingDot color={C.red} />}
              <span style={{ fontSize: "0.6875rem", fontWeight: 700, color: t.active ? C.red : "rgba(255,255,255,0.25)" }}>{t.detected}</span>
            </div>
            {hovered === t.id && (
              <div style={{ fontSize: "0.5625rem", color: "rgba(255,255,255,0.3)", marginTop: "0.2rem" }}>{t.id}</div>
            )}
          </motion.div>
        ))}
      </div>
    </Card>
  );
}

// ── 6. LATEST CVEs ───────────────────────────────────────────────
function CvePanel() {
  return (
    <Card delay={0.3} style={{ padding: 28 }}>
      <SectionTitle
        title="Latest CVEs"
        right={<Pill text="NVD Feed" color={C.cyan} />}
      />
      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        {CVES.map((c, i) => (
          <motion.div key={c.id} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}
            style={{ padding: "0.625rem 0.75rem", borderRadius: 9, background: "rgba(255,255,255,0.025)", display: "flex", gap: "0.75rem", alignItems: "flex-start", cursor: "pointer", transition: "background 150ms" }}
            whileHover={{ backgroundColor: "rgba(255,255,255,0.045)" }}>
            {/* CVSS badge */}
            <div style={{ flexShrink: 0, textAlign: "center", minWidth: 48 }}>
              <div style={{ fontSize: "1rem", fontWeight: 800, color: sevColor(c.sev), lineHeight: 1 }}>{c.score}</div>
              <Pill text={sevLabel(c.sev)} color={sevColor(c.sev)} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.2rem" }}>
                <code style={{ fontSize: "0.75rem", fontWeight: 700, color: "#e2e2f0", fontFamily: "monospace" }}>{c.id}</code>
                {c.affected > 0 && <Pill text={`${c.affected} assets`} color={sevColor(c.sev)} />}
              </div>
              <p style={{ fontSize: "0.6875rem", color: C.cyan, fontWeight: 600, marginBottom: "0.15rem" }}>{c.product}</p>
              <p style={{ fontSize: "0.6875rem", color: "rgba(255,255,255,0.4)", lineHeight: 1.4 }}>{c.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Card>
  );
}

// ── 7. ASSET INVENTORY ───────────────────────────────────────────
function AssetPanel() {
  const total = assetData.reduce((s, a) => s + a.value, 0);
  return (
    <Card delay={0.2} style={{ padding: 28 }}>
      <SectionTitle title="Asset Inventory" sub={`${total.toLocaleString()} total assets`} />
      <div style={{ display: "flex", justifyContent: "center", marginBottom: "0.75rem" }}>
        <ResponsiveContainer width={160} height={160}>
          <PieChart>
            <Pie data={assetData} cx="50%" cy="50%" innerRadius={45} outerRadius={72} paddingAngle={3}
              dataKey="value" startAngle={90} endAngle={-270}>
              {assetData.map((a) => <Cell key={a.name} fill={a.color} strokeWidth={0} />)}
            </Pie>
            <Tooltip contentStyle={{ background: C.elevated, border: `1px solid ${C.border}`, borderRadius: 8, fontSize: 12 }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        {assetData.map(a => (
          <div key={a.name} style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
            <div style={{ width: 8, height: 8, borderRadius: 2, background: a.color, flexShrink: 0 }} />
            <span style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.5)", flex: 1 }}>{a.name}</span>
            <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "#fff" }}>{a.value.toLocaleString()}</span>
            <AnimBar value={a.pct} color={a.color} showVal={false} />
          </div>
        ))}
      </div>
    </Card>
  );
}

// ── 8. VULNERABILITY DISTRIBUTION ───────────────────────────────
function VulnPanel() {
  const total = vulnDistData.reduce((s, v) => s + v.count, 0);
  return (
    <Card delay={0.24} style={{ padding: 28 }}>
      <SectionTitle title="Vulnerability Distribution" sub={`${total} total findings`} />
      <ResponsiveContainer width="100%" height={160}>
        <BarChart data={vulnDistData} layout="vertical" margin={{ left: 0, right: 10, top: 0, bottom: 0 }}>
          <XAxis type="number" tick={{ fill: "#6b7280", fontSize: 10 }} axisLine={false} tickLine={false} />
          <YAxis type="category" dataKey="name" tick={{ fill: "#9ca3af", fontSize: 11, fontWeight: 600 }} axisLine={false} tickLine={false} width={58} />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="count" name="Count" radius={[0, 4, 4, 0]}>
            {vulnDistData.map(v => <Cell key={v.name} fill={v.color} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem", marginTop: "0.25rem" }}>
        {vulnDistData.map(v => (
          <AnimBar key={v.name} value={Math.round((v.count / total) * 100)} color={v.color} label={`${v.name}: ${v.count}`} />
        ))}
      </div>
    </Card>
  );
}

// ── 9. THREAT HEATMAP ────────────────────────────────────────────
const DAYS_SHORT = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

function ThreatHeatmap() {
  const maxVal = Math.max(...heatmapData.flatMap(h => h.days));
  function cellColor(v: number): string {
    if (v === 0) return "rgba(255,255,255,0.04)";
    const intensity = v / maxVal;
    if (intensity > 0.7) return `rgba(255,51,51,${0.4 + intensity * 0.5})`;
    if (intensity > 0.4) return `rgba(249,115,22,${0.3 + intensity * 0.5})`;
    return `rgba(251,191,36,${0.2 + intensity * 0.4})`;
  }
  return (
    <Card delay={0.28} style={{ padding: 28 }}>
      <SectionTitle title="Threat Activity Heatmap" sub="Hours × days (last 7 days)" />
      {/* Day labels */}
      <div style={{ display: "grid", gridTemplateColumns: "56px repeat(7,1fr)", gap: 3, marginBottom: 3 }}>
        <div/>
        {DAYS_SHORT.map(d => <div key={d} style={{ fontSize: "0.625rem", color: "rgba(255,255,255,0.3)", textAlign: "center", fontWeight: 600 }}>{d}</div>)}
      </div>
      {/* Grid */}
      {heatmapData.map(row => (
        <div key={row.hour} style={{ display: "grid", gridTemplateColumns: "56px repeat(7,1fr)", gap: 3, marginBottom: 3 }}>
          <div style={{ fontSize: "0.5625rem", color: "rgba(255,255,255,0.25)", display: "flex", alignItems: "center" }}>{row.hour}</div>
          {row.days.map((v, j) => (
            <motion.div key={j} title={`${v} events`} whileHover={{ scale: 1.2 }}
              style={{ height: 16, borderRadius: 3, background: cellColor(v), cursor: "pointer", transition: "background 200ms" }} />
          ))}
        </div>
      ))}
      {/* Legend */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginTop: "0.75rem", justifyContent: "flex-end" }}>
        <span style={{ fontSize: "0.625rem", color: "rgba(255,255,255,0.25)" }}>Less</span>
        {[0.1,0.3,0.5,0.7,0.9].map((i,idx) => (
          <div key={idx} style={{ width: 12, height: 12, borderRadius: 2, background: cellColor(Math.round(i * maxVal)) }} />
        ))}
        <span style={{ fontSize: "0.625rem", color: "rgba(255,255,255,0.25)" }}>More</span>
      </div>
    </Card>
  );
}

// ── 10. AI RECOMMENDATIONS ───────────────────────────────────────
function AiRecs() {
  const [copiedId, setCopiedId] = useState<string|null>(null);
  function copy(id: string, text: string) {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  }
  return (
    <Card delay={0.32} style={{ padding: 28 }}>
      <SectionTitle
        title="AI Recommendations"
        right={
          <div style={{ display: "flex", alignItems: "center", gap: "0.375rem", padding: "0.2rem 0.6rem", borderRadius: 999, background: `${C.neon}12`, border: `1px solid ${C.neon}25` }}>
            <Bot size={11} color={C.neon} />
            <span style={{ fontSize: "0.6rem", fontWeight: 700, color: C.neon, letterSpacing: "0.04em" }}>AI POWERED</span>
          </div>
        }
      />
      <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
        {AI_RECS.map((r, i) => (
          <motion.div key={r.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            style={{ padding: "0.75rem 0.875rem", borderRadius: 10, background: `${sevBg(r.prio)}`,
              borderLeft: `3px solid ${sevColor(r.prio)}`, position: "relative" }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem", marginBottom: "0.3rem" }}>
              <Pill text={sevLabel(r.prio)} color={sevColor(r.prio)} />
              <p style={{ fontSize: "0.8125rem", fontWeight: 700, color: "#e2e2f0", flex: 1 }}>{r.title}</p>
              <button onClick={() => copy(r.id, r.body)} style={{ flexShrink: 0, background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.25)", padding: 2 }}>
                {copiedId === r.id ? <Check size={12} color={C.neon} /> : <Copy size={12} />}
              </button>
            </div>
            <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.45)", lineHeight: 1.55, marginBottom: "0.5rem" }}>{r.body}</p>
            <button style={{ fontSize: "0.75rem", fontWeight: 700, color: sevColor(r.prio), background: "none", border: `1px solid ${sevColor(r.prio)}33`, borderRadius: 6, padding: "0.3rem 0.7rem", cursor: "pointer", transition: "all 150ms" }}>
              {r.action}
            </button>
          </motion.div>
        ))}
      </div>
    </Card>
  );
}

// ── 11. VULNERABILITY TREND (30-day line chart) ─────────────────
function VulnTrend() {
  return (
    <Card delay={0.2} style={{ padding: 28 }}>
      <SectionTitle title="Vulnerability Trend" sub="30-day rolling view" />
      <ResponsiveContainer width="100%" height={180}>
        <LineChart data={vulnTrendData} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
          <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
          <XAxis dataKey="day" tick={{ fill: "#6b7280", fontSize: 10 }} axisLine={false} tickLine={false}
            tickFormatter={v => v % 5 === 0 ? `Day ${v}` : ""} />
          <YAxis tick={{ fill: "#6b7280", fontSize: 10 }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Line type="monotone" dataKey="critical" name="Critical" stroke={C.red}    strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="high"     name="High"     stroke={C.orange} strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="medium"   name="Medium"   stroke={C.yellow} strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}

// ── 12. ACTIVITY FEED ────────────────────────────────────────────
function ActivityFeed() {
  function IconFor({ type, color }: { type: string; color: string }) {
    const s = 14;
    const icons: Record<string, React.ReactNode> = {
      scan:   <Radar size={s} />,
      alert:  <AlertTriangle size={s} />,
      report: <FileText size={s} />,
      cve:    <ShieldAlert size={s} />,
      patch:  <CheckCircle2 size={s} />,
      user:   <Users size={s} />,
    };
    return (
      <div style={{ width: 28, height: 28, borderRadius: 7, background: `${color}18`, display: "flex", alignItems: "center", justifyContent: "center", color, flexShrink: 0 }}>
        {icons[type] || <Activity size={s} />}
      </div>
    );
  }
  return (
    <Card delay={0.34} style={{ padding: 28 }}>
      <SectionTitle title="Recent Activity" sub="Security events timeline" />
      <div style={{ position: "relative", paddingLeft: "1rem" }}>
        {/* Vertical timeline line */}
        <div style={{ position: "absolute", left: "1.25rem", top: 8, bottom: 8, width: 1, background: "rgba(255,255,255,0.07)" }} />
        <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
          {ACTIVITY.map((a, i) => (
            <motion.div key={a.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}
              style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start", padding: "0.5rem 0.25rem", position: "relative" }}>
              {/* Dot on line */}
              <div style={{ position: "absolute", left: -3, top: 18, width: 7, height: 7, borderRadius: "50%", background: a.color, boxShadow: `0 0 6px ${a.color}` }} />
              <IconFor type={a.icon} color={a.color} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: "0.8125rem", fontWeight: 600, color: "#e2e2f0", lineHeight: 1.3 }}>{a.text}</p>
                <p style={{ fontSize: "0.6875rem", color: "rgba(255,255,255,0.35)", marginTop: "0.15rem" }}>{a.sub}</p>
              </div>
              <span style={{ fontSize: "0.6875rem", color: "rgba(255,255,255,0.25)", flexShrink: 0, marginTop: 2 }}>{a.time}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </Card>
  );
}

// ── 13. ACTIVE SCANS ─────────────────────────────────────────────
function ActiveScans() {
  return (
    <Card delay={0.36} style={{ padding: 28 }}>
      <SectionTitle
        title="Active Scans"
        right={
          <span style={{ padding: "0.2rem 0.6rem", borderRadius: 999, fontSize: "0.6875rem", fontWeight: 700, background: `${C.cyan}18`, color: C.cyan, border: `1px solid ${C.cyan}33` }}>
            {ACTIVE_SCANS.length} running
          </span>
        }
      />
      <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
        {ACTIVE_SCANS.map((s, i) => (
          <motion.div key={s.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.375rem" }}>
              <div>
                <span style={{ fontSize: "0.8125rem", fontWeight: 700, color: "#e2e2f0", fontFamily: "monospace" }}>{s.target}</span>
                <span style={{ marginLeft: "0.5rem", padding: "0.1rem 0.45rem", borderRadius: 999, fontSize: "0.6rem", fontWeight: 700, background: `${C.cyan}15`, color: C.cyan, border: `1px solid ${C.cyan}25` }}>{s.type}</span>
              </div>
              <span style={{ fontSize: "0.875rem", fontWeight: 800, color: C.neon }}>{s.pct}%</span>
            </div>
            <AnimBar value={s.pct} color={C.neon} showVal={false} />
          </motion.div>
        ))}
      </div>
    </Card>
  );
}

// ── 14. SECURITY HEALTH SCORES ───────────────────────────────────
function SecurityHealth() {
  const scores = [
    { label: "Endpoint Security",  score: 84, color: C.neon    },
    { label: "Network Defense",    score: 71, color: C.cyan    },
    { label: "Identity & Access",  score: 58, color: C.yellow  },
    { label: "Cloud Posture",      score: 79, color: C.purple  },
    { label: "Data Protection",    score: 65, color: C.orange  },
    { label: "Threat Intelligence",score: 92, color: C.neon    },
  ];
  return (
    <Card delay={0.25} style={{ padding: 28 }}>
      <SectionTitle title="Security Health" sub="Domain scores" />
      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {scores.map(s => (
          <div key={s.label}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.3rem" }}>
              <span style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.5)" }}>{s.label}</span>
              <span style={{ fontSize: "0.75rem", fontWeight: 700, color: s.score >= 80 ? C.neon : s.score >= 65 ? C.yellow : C.red }}>{s.score}/100</span>
            </div>
            <AnimBar value={s.score} color={s.color} showVal={false} />
          </div>
        ))}
      </div>
    </Card>
  );
}

// ═══════════════════════════════════════════════════════════════════
// DASHBOARD HEADER
// ═══════════════════════════════════════════════════════════════════
function DashboardHeader() {
  const [lastRefresh, setLastRefresh] = useState("Just now");
  const [spinning, setSpinning] = useState(false);
  function refresh() {
    setSpinning(true);
    setTimeout(() => { setSpinning(false); setLastRefresh("Just now"); }, 900);
  }
  return (
    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "1.5rem", flexWrap: "wrap", gap: "1rem" }}>
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.625rem", marginBottom: "0.4rem" }}>
          <div style={{ width: 3, height: 22, borderRadius: 2, background: C.neon, boxShadow: `0 0 8px ${C.neon}` }} />
          <h1 style={{ fontSize: "1.375rem", fontWeight: 800, color: "#fff", letterSpacing: "-0.02em" }}>Security Operations Center</h1>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem", padding: "0.2rem 0.65rem", borderRadius: 999, background: `${C.neon}12`, border: `1px solid ${C.neon}25`, fontSize: "0.6rem", fontWeight: 700, color: C.neon, letterSpacing: "0.06em" }}>
            <span style={{ width: 5, height: 5, borderRadius: "50%", background: C.neon, boxShadow: `0 0 6px ${C.neon}`, animation: "pulse-dot 2s ease-in-out infinite" }} />
            LIVE
          </span>
        </div>
        <p style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.4)" }}>
          Real-time threat monitoring · {new Date().toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric"})}
        </p>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
        <span style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.3)" }}>Updated: {lastRefresh}</span>
        <motion.button onClick={refresh} animate={spinning ? { rotate: 360 } : { rotate: 0 }}
          transition={{ duration: 0.7, ease: "linear" }}
          style={{ padding: "0.5rem", borderRadius: 9, background: "rgba(255,255,255,0.05)", border: `1px solid ${C.border}`, color: "rgba(255,255,255,0.4)", cursor: "pointer" }}>
          <RefreshCw size={14} />
        </motion.button>
        <button style={{ display: "flex", alignItems: "center", gap: "0.375rem", padding: "0.5rem 0.9rem", borderRadius: 9, background: "rgba(255,255,255,0.05)", border: `1px solid ${C.border}`, color: "rgba(255,255,255,0.55)", fontSize: "0.8125rem", fontWeight: 600, cursor: "pointer" }}>
          <Filter size={13} /> Filter
        </button>
        <button style={{ display: "flex", alignItems: "center", gap: "0.375rem", padding: "0.5rem 0.9rem", borderRadius: 9, background: `linear-gradient(135deg,${C.neon},#00cc33)`, color: "#0a0a0f", fontSize: "0.8125rem", fontWeight: 700, cursor: "pointer", border: "none", boxShadow: `0 0 16px ${C.neon}40` }}>
          <Eye size={13} /> Live View
        </button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// MAIN EXPORT
// ═══════════════════════════════════════════════════════════════════
export default function DashboardContent() {
  return (
    <DashboardLayout>
      <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
        {/* Header */}
        <DashboardHeader />

        {/* ── ROW 1: KPI Cards (6 cols) */}
        <KpiRow />

        {/* ── ROW 2: Threat Timeline (2/3) + Risk Gauge (1/3) */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 24 }}>
          <ThreatTimeline />
          <RiskPanel />
        </div>

        {/* ── ROW 3: Threat Feed + MITRE + CVEs */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24 }}>
          <ThreatFeed />
          <MitrePanel />
          <CvePanel />
        </div>

        {/* ── ROW 4: Asset Pie + Vuln Dist + Security Health */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24 }}>
          <AssetPanel />
          <VulnPanel />
          <SecurityHealth />
        </div>

        {/* ── ROW 5: Heatmap + Vuln Trend */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <ThreatHeatmap />
          <VulnTrend />
        </div>

        {/* ── ROW 6: AI Recs + Activity Feed + Active Scans */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24 }}>
          <AiRecs />
          <ActivityFeed />
          <ActiveScans />
        </div>
      </div>
    </DashboardLayout>
  );
}
