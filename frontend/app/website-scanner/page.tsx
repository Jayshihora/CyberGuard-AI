"use client";

/**
 * CyberGuard AI — Website Scanner Page
 * Placeholder UI for web vulnerability analysis.
 */
import { motion } from "framer-motion";
import { Globe, Search, ShieldCheck, AlertTriangle, Info, Code, Lock, FileSearch } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { GlassCard } from "@/components/ui/GlassCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

const CHECK_CATEGORIES = [
  {
    icon: <Lock size={14} />,
    label: "SSL/TLS Analysis",
    checks: ["Certificate validity", "Cipher strength", "HSTS header", "Protocol versions"],
    color: "text-neon-green",
    bg: "bg-neon-green/10",
  },
  {
    icon: <Code size={14} />,
    label: "Injection Attacks",
    checks: ["SQL Injection", "XSS (reflected/stored)", "Command Injection", "LDAP Injection"],
    color: "text-red-400",
    bg: "bg-red-500/10",
  },
  {
    icon: <ShieldCheck size={14} />,
    label: "Security Headers",
    checks: ["Content-Security-Policy", "X-Frame-Options", "X-XSS-Protection", "CORS policy"],
    color: "text-cyan",
    bg: "bg-cyan/10",
  },
  {
    icon: <FileSearch size={14} />,
    label: "Information Disclosure",
    checks: ["Directory traversal", "Sensitive file exposure", "Server version leak", "API key exposure"],
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
  },
];

export default function WebsiteScannerPage() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Website Scanner"
        subtitle="Detect SQL injections, XSS, misconfigurations, and security header issues on any website."
        accent="cyan"
        actions={
          <Badge variant="yellow" dot>
            Coming Soon
          </Badge>
        }
      />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* ── Main scan form ────────────────────────────── */}
        <div className="xl:col-span-2 space-y-6">
          <GlassCard>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-xl bg-cyan/10">
                <Globe size={18} className="text-cyan" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-white">Website Scan Configuration</h2>
                <p className="text-xs text-white/40">Enter a target URL to begin vulnerability analysis</p>
              </div>
            </div>

            <div className="space-y-5">
              {/* URL input */}
              <div>
                <label className="block text-xs font-semibold text-white/50 mb-2 uppercase tracking-wider">
                  Target URL
                </label>
                <div className="relative">
                  <Globe size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/25" />
                  <input
                    type="url"
                    placeholder="https://target.example.com"
                    disabled
                    className="input-field pl-10 font-mono disabled:opacity-60 disabled:cursor-not-allowed"
                  />
                </div>
              </div>

              {/* Scan depth */}
              <div>
                <label className="block text-xs font-semibold text-white/50 mb-3 uppercase tracking-wider">
                  Crawl Depth
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "Shallow", desc: "Entry page only", active: true },
                    { label: "Standard", desc: "2 levels deep", active: false },
                    { label: "Deep", desc: "Full site crawl", active: false },
                  ].map(({ label, desc, active }) => (
                    <div
                      key={label}
                      className={`p-3 rounded-xl border text-center cursor-not-allowed ${
                        active
                          ? "border-cyan/30 bg-cyan/5"
                          : "border-white/[0.07] opacity-50"
                      }`}
                    >
                      <p className={`text-xs font-bold ${active ? "text-cyan" : "text-white/50"}`}>{label}</p>
                      <p className="text-[10px] text-white/30 mt-0.5">{desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Check modules */}
              <div>
                <label className="block text-xs font-semibold text-white/50 mb-3 uppercase tracking-wider">
                  Check Modules (all enabled by default)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {["OWASP Top 10", "Security Headers", "SSL/TLS", "Open Redirects", "CORS", "Clickjacking", "File Inclusion", "Sensitive Data"].map((mod) => (
                    <div key={mod} className="flex items-center gap-2 p-2.5 rounded-lg bg-white/[0.03] border border-white/[0.06] cursor-not-allowed opacity-70">
                      <div className="w-3.5 h-3.5 rounded border border-cyan/40 bg-cyan/10 flex items-center justify-center flex-shrink-0">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan" />
                      </div>
                      <span className="text-[11px] text-white/60 font-medium">{mod}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Button variant="cyan" size="lg" className="w-full" disabled icon={<Search size={16} />}>
                Start Website Scan
              </Button>
              <p className="text-[11px] text-white/25 text-center">
                Scanner functionality is under development.
              </p>
            </div>
          </GlassCard>

          {/* Coming Soon Notice */}
          <GlassCard accent="cyan">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-cyan/10 flex-shrink-0">
                <Info size={16} className="text-cyan" />
              </div>
              <div>
                <p className="text-sm font-bold text-white mb-1">Web Scanner in Development</p>
                <p className="text-xs text-white/45 leading-relaxed">
                  Integration with OWASP ZAP, Nikto, and custom vulnerability detection modules is planned
                  for the next milestone. Results will stream in real-time with severity-ranked findings.
                </p>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* ── Capabilities sidebar ──────────────────────── */}
        <div className="space-y-4">
          {CHECK_CATEGORIES.map(({ icon, label, checks, color, bg }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <GlassCard padding="md">
                <div className={`flex items-center gap-2 mb-3 ${color}`}>
                  <div className={`p-1.5 rounded-lg ${bg}`}>{icon}</div>
                  <span className="text-xs font-bold">{label}</span>
                </div>
                <ul className="space-y-1.5">
                  {checks.map((check) => (
                    <li key={check} className="flex items-center gap-2 text-[11px] text-white/45">
                      <div className={`w-1 h-1 rounded-full ${color.replace("text-", "bg-")} flex-shrink-0`} />
                      {check}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
