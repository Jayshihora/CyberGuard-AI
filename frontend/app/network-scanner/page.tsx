"use client";

/**
 * CyberGuard AI — Network Scanner Page
 * Professional placeholder UI with scan form and coming-soon panel.
 */
import { motion } from "framer-motion";
import { Network, Search, Settings2, Clock, Shield, Zap, AlertTriangle, Info } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { GlassCard } from "@/components/ui/GlassCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import type { Metadata } from "next";

const SCAN_TYPES = [
  { id: "quick", label: "Quick Scan", desc: "Top 100 common ports (~2 min)", icon: <Zap size={14} /> },
  { id: "full", label: "Full Scan", desc: "All 65,535 ports (~15 min)", icon: <Search size={14} /> },
  { id: "stealth", label: "Stealth Scan", desc: "SYN scan, low footprint", icon: <Shield size={14} /> },
  { id: "vuln", label: "Vulnerability Scan", desc: "CVE detection + service enum", icon: <AlertTriangle size={14} /> },
];

const CAPABILITIES = [
  "Port discovery (TCP/UDP)",
  "OS fingerprinting",
  "Service version detection",
  "CVE vulnerability matching",
  "Banner grabbing",
  "Nmap integration",
  "CIDR range support",
  "Export to PDF/JSON",
];

export default function NetworkScannerPage() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Network Scanner"
        subtitle="Discover open ports, services, and vulnerabilities across your network infrastructure."
        accent="green"
        actions={
          <Badge variant="yellow" dot>
            Coming Soon
          </Badge>
        }
      />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* ── Scan Configuration Panel ──────────────────── */}
        <div className="xl:col-span-2 space-y-6">
          <GlassCard>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-xl bg-neon-green/10">
                <Network size={18} className="text-neon-green" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-white">Scan Configuration</h2>
                <p className="text-xs text-white/40">Define your target and scan parameters</p>
              </div>
            </div>

            {/* Target input */}
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-white/50 mb-2 uppercase tracking-wider">
                  Target (IP, Range, or Hostname)
                </label>
                <div className="relative">
                  <Network size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/25" />
                  <input
                    type="text"
                    placeholder="192.168.1.0/24  or  target.example.com"
                    disabled
                    className="input-field pl-10 font-mono disabled:opacity-60 disabled:cursor-not-allowed"
                  />
                </div>
              </div>

              {/* Scan type selection */}
              <div>
                <label className="block text-xs font-semibold text-white/50 mb-3 uppercase tracking-wider">
                  Scan Type
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SCAN_TYPES.map((type, i) => (
                    <motion.div
                      key={type.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.07 }}
                      className={`p-3.5 rounded-xl border cursor-not-allowed transition-all ${
                        i === 0
                          ? "border-neon-green/30 bg-neon-green/5"
                          : "border-white/[0.07] bg-white/[0.02] opacity-60"
                      }`}
                    >
                      <div className={`flex items-center gap-2 mb-1 ${i === 0 ? "text-neon-green" : "text-white/50"}`}>
                        {type.icon}
                        <span className="text-xs font-bold">{type.label}</span>
                        {i === 0 && <span className="ml-auto text-[10px] bg-neon-green/20 text-neon-green px-1.5 py-0.5 rounded-full">Default</span>}
                      </div>
                      <p className="text-[11px] text-white/35 pl-5">{type.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Advanced options */}
              <div>
                <label className="block text-xs font-semibold text-white/50 mb-3 uppercase tracking-wider">
                  Advanced Options
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: "Port Range", placeholder: "1-1000", mono: true },
                    { label: "Threads", placeholder: "100", mono: true },
                    { label: "Timeout (ms)", placeholder: "3000", mono: true },
                    { label: "Rate Limit", placeholder: "None", mono: false },
                  ].map(({ label, placeholder, mono }) => (
                    <div key={label}>
                      <label className="block text-[11px] text-white/35 mb-1.5">{label}</label>
                      <input
                        type="text"
                        placeholder={placeholder}
                        disabled
                        className={`input-field py-2 text-xs disabled:opacity-50 disabled:cursor-not-allowed ${mono ? "font-mono" : ""}`}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Launch button */}
              <div className="pt-2">
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                  disabled
                  icon={<Search size={16} />}
                >
                  Launch Network Scan
                </Button>
                <p className="text-[11px] text-white/25 text-center mt-2.5">
                  Scanner functionality is under development. Check back soon.
                </p>
              </div>
            </div>
          </GlassCard>

          {/* Coming Soon Notice */}
          <GlassCard accent="cyan">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-cyan/10 flex-shrink-0 mt-0.5">
                <Info size={16} className="text-cyan" />
              </div>
              <div>
                <p className="text-sm font-bold text-white mb-1">Scanner in Development</p>
                <p className="text-xs text-white/45 leading-relaxed">
                  The network scanner backend integration with Nmap, vulnerability databases (NVD, CVE),
                  and real-time result streaming is currently being built. The UI and API endpoints
                  are already scaffolded — scanner logic will be wired in the next milestone.
                </p>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* ── Sidebar Info ──────────────────────────────── */}
        <div className="space-y-6">
          {/* Capabilities */}
          <GlassCard>
            <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
              <Settings2 size={14} className="text-neon-green" />
              Planned Capabilities
            </h3>
            <ul className="space-y-2.5">
              {CAPABILITIES.map((cap) => (
                <li key={cap} className="flex items-center gap-2.5 text-xs text-white/50">
                  <div className="w-1.5 h-1.5 rounded-full bg-neon-green/50 flex-shrink-0" />
                  {cap}
                </li>
              ))}
            </ul>
          </GlassCard>

          {/* Estimated times */}
          <GlassCard>
            <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
              <Clock size={14} className="text-cyan" />
              Scan Duration Estimates
            </h3>
            <div className="space-y-3">
              {[
                { scan: "Quick (100 ports)", time: "~2 min", color: "text-neon-green" },
                { scan: "Standard (1000 ports)", time: "~5 min", color: "text-cyan" },
                { scan: "Full (65k ports)", time: "~15 min", color: "text-yellow-400" },
                { scan: "Vuln Scan", time: "~20 min", color: "text-orange-400" },
              ].map(({ scan, time, color }) => (
                <div key={scan} className="flex items-center justify-between text-xs">
                  <span className="text-white/40">{scan}</span>
                  <span className={`font-bold font-mono ${color}`}>{time}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </DashboardLayout>
  );
}
