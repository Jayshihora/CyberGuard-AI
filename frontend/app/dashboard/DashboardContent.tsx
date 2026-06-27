"use client";

/**
 * DashboardContent — The main SOC dashboard view.
 * Shows KPI stats, live alert feed, recent scans, and threat map.
 */
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Shield,
  Activity,
  Network,
  Globe,
  Clock,
  ArrowRight,
  TrendingUp,
  Cpu,
  Wifi,
  Eye,
} from "lucide-react";
import Link from "next/link";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/ui/StatCard";
import { GlassCard } from "@/components/ui/GlassCard";
import { AlertItem } from "@/components/ui/AlertItem";
import { PageHeader } from "@/components/ui/PageHeader";
import { ThreatBadge, StatusBadge } from "@/components/ui/Badge";

// ── Mock Data ─────────────────────────────────────────────────
const STATS = [
  {
    label: "Active Threats",
    value: "14",
    change: "+3 today",
    changeType: "up" as const,
    icon: <AlertTriangle size={18} />,
    color: "red" as const,
    description: "Requires immediate attention",
  },
  {
    label: "Protected Assets",
    value: "2,847",
    change: "+12 this week",
    changeType: "up" as const,
    icon: <Shield size={18} />,
    color: "green" as const,
    description: "Hosts, endpoints, services",
  },
  {
    label: "Scans Today",
    value: "128",
    change: "+24% vs yesterday",
    changeType: "up" as const,
    icon: <Activity size={18} />,
    color: "cyan" as const,
    description: "Network + website scans",
  },
  {
    label: "Vulnerabilities",
    value: "37",
    change: "-8 resolved today",
    changeType: "down" as const,
    icon: <Eye size={18} />,
    color: "yellow" as const,
    description: "Across all assets",
  },
];

const ALERTS = [
  {
    id: "1",
    title: "Suspicious Outbound Traffic",
    description: "192.168.1.105 → 45.33.32.156 on port 4444 — possible C2 beacon",
    severity: "critical" as const,
    source: "IDS Engine",
    time: "2m ago",
    isRead: false,
  },
  {
    id: "2",
    title: "Brute Force Attempt Detected",
    description: "47 failed SSH login attempts from 203.0.113.42",
    severity: "high" as const,
    source: "Auth Monitor",
    time: "11m ago",
    isRead: false,
  },
  {
    id: "3",
    title: "Outdated SSL Certificate",
    description: "api.internal.company.com — expires in 7 days",
    severity: "medium" as const,
    source: "Cert Scanner",
    time: "45m ago",
    isRead: true,
  },
  {
    id: "4",
    title: "New Device on Network",
    description: "Unknown device 00:1A:2B:3C:4D:5E joined VLAN 10",
    severity: "low" as const,
    source: "NAC System",
    time: "1h ago",
    isRead: true,
  },
];

const RECENT_SCANS = [
  { target: "192.168.1.0/24", type: "network", status: "completed", threats: 3, time: "5m ago" },
  { target: "app.company.com", type: "website", status: "completed", threats: 1, time: "23m ago" },
  { target: "10.0.0.0/8", type: "network", status: "running", threats: 0, time: "1h ago" },
  { target: "api.internal.com", type: "website", status: "pending", threats: 0, time: "1h ago" },
];

const THREAT_CATEGORIES = [
  { label: "Malware", value: 42, color: "bg-red-500" },
  { label: "Phishing", value: 28, color: "bg-orange-400" },
  { label: "Exploit", value: 18, color: "bg-yellow-400" },
  { label: "Recon", value: 12, color: "bg-cyan" },
];

export default function DashboardContent() {
  const now = new Date().toLocaleString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <DashboardLayout>
      {/* ── Page Header ──────────────────────────────────── */}
      <PageHeader
        title="Security Dashboard"
        subtitle={`Last updated: ${now}`}
        actions={
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-neon-green/5 border border-neon-green/15">
              <div className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" />
              <span className="text-xs font-semibold text-neon-green">Live</span>
            </div>
            <Link href="/network-scanner">
              <button className="btn-secondary text-sm py-2 px-4">
                <Network size={14} />
                New Scan
              </button>
            </Link>
          </div>
        }
      />

      {/* ── Stats Grid ───────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {STATS.map((stat, i) => (
          <StatCard key={stat.label} {...stat} index={i} />
        ))}
      </div>

      {/* ── Main Content Grid ─────────────────────────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">

        {/* Live Alert Feed — 2 cols wide */}
        <GlassCard className="xl:col-span-2" padding="none">
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.06]">
            <div>
              <h2 className="text-sm font-bold text-white">Live Threat Feed</h2>
              <p className="text-xs text-white/35 mt-0.5">Real-time security alerts</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-red-500/15 text-red-400 border border-red-500/20">
                2 CRITICAL
              </span>
              <button className="text-xs font-semibold text-neon-green hover:text-neon-green/80 transition-colors flex items-center gap-1">
                View all <ArrowRight size={10} />
              </button>
            </div>
          </div>
          <div className="p-4 space-y-2">
            {ALERTS.map((alert, i) => (
              <AlertItem key={alert.id} {...alert} index={i} />
            ))}
          </div>
        </GlassCard>

        {/* Threat Breakdown */}
        <GlassCard padding="none">
          <div className="px-5 py-4 border-b border-white/[0.06]">
            <h2 className="text-sm font-bold text-white">Threat Categories</h2>
            <p className="text-xs text-white/35 mt-0.5">Last 30 days</p>
          </div>
          <div className="p-5 space-y-4">
            {THREAT_CATEGORIES.map(({ label, value, color }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 + 0.2 }}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-semibold text-white/70">{label}</span>
                  <span className="text-xs font-bold text-white">{value}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${value}%` }}
                    transition={{ delay: i * 0.1 + 0.4, duration: 0.8, ease: "easeOut" }}
                    className={`h-full rounded-full ${color}`}
                  />
                </div>
              </motion.div>
            ))}

            {/* System Health */}
            <div className="mt-6 pt-4 border-t border-white/[0.06]">
              <p className="text-xs font-bold text-white/50 uppercase tracking-wider mb-3">System Health</p>
              <div className="space-y-2.5">
                {[
                  { label: "IDS Engine", status: "Operational", icon: <Cpu size={12} />, ok: true },
                  { label: "Network Monitor", status: "Operational", icon: <Wifi size={12} />, ok: true },
                  { label: "AI Analysis", status: "Operational", icon: <Activity size={12} />, ok: true },
                ].map(({ label, status, icon, ok }) => (
                  <div key={label} className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-white/50">
                      {icon}
                      {label}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className={`w-1.5 h-1.5 rounded-full ${ok ? "bg-neon-green animate-pulse" : "bg-red-500"}`} />
                      <span className={`text-[10px] font-bold ${ok ? "text-neon-green" : "text-red-400"}`}>
                        {status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* ── Recent Scans ──────────────────────────────────── */}
      <GlassCard padding="none">
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.06]">
          <div>
            <h2 className="text-sm font-bold text-white">Recent Scans</h2>
            <p className="text-xs text-white/35 mt-0.5">Latest network & website scan results</p>
          </div>
          <Link href="/network-scanner">
            <button className="text-xs font-semibold text-neon-green hover:text-neon-green/80 transition-colors flex items-center gap-1">
              Run New Scan <ArrowRight size={10} />
            </button>
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/[0.04]">
                {["Target", "Type", "Status", "Threats Found", "Completed"].map((h) => (
                  <th key={h} className="px-5 py-3 text-left text-[10px] font-bold text-white/25 uppercase tracking-wider">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {RECENT_SCANS.map((scan, i) => (
                <motion.tr
                  key={scan.target}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="hover:bg-white/[0.02] transition-colors"
                >
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      {scan.type === "network" ? (
                        <Network size={13} className="text-neon-green flex-shrink-0" />
                      ) : (
                        <Globe size={13} className="text-cyan flex-shrink-0" />
                      )}
                      <span className="font-mono text-xs text-white font-medium">{scan.target}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="capitalize text-xs text-white/50">{scan.type}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={scan.status} />
                  </td>
                  <td className="px-5 py-3.5">
                    <span className={`text-xs font-bold ${scan.threats > 0 ? "text-red-400" : "text-neon-green"}`}>
                      {scan.threats > 0 ? `${scan.threats} found` : "Clean"}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-1.5 text-xs text-white/30">
                      <Clock size={11} />
                      {scan.time}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </DashboardLayout>
  );
}
