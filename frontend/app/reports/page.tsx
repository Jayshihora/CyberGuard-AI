"use client";

/**
 * CyberGuard AI — Reports Page
 * Security reports management with placeholder data.
 */
import { motion } from "framer-motion";
import {
  FileText,
  Plus,
  Search,
  Download,
  Eye,
  Trash2,
  Calendar,
  Filter,
  TrendingUp,
} from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { GlassCard } from "@/components/ui/GlassCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { ThreatBadge } from "@/components/ui/Badge";
import type { ThreatLevel } from "@/types";

const SAMPLE_REPORTS = [
  {
    id: 1,
    title: "Weekly Security Summary — Week 26",
    description: "Comprehensive review of threats detected, scans run, and vulnerabilities resolved.",
    threat_level: "high" as ThreatLevel,
    is_published: true,
    created_at: "2025-06-26T09:00:00Z",
    author: "John Doe",
    scan_count: 47,
  },
  {
    id: 2,
    title: "Network Vulnerability Assessment — Q2 2025",
    description: "Full network infrastructure audit covering all /24 subnets.",
    threat_level: "critical" as ThreatLevel,
    is_published: true,
    created_at: "2025-06-20T14:30:00Z",
    author: "John Doe",
    scan_count: 12,
  },
  {
    id: 3,
    title: "Web Application Security Audit",
    description: "OWASP Top 10 analysis of customer-facing web applications.",
    threat_level: "medium" as ThreatLevel,
    is_published: false,
    created_at: "2025-06-18T11:00:00Z",
    author: "John Doe",
    scan_count: 8,
  },
  {
    id: 4,
    title: "Incident Report — Brute Force Campaign",
    description: "Post-incident analysis of the SSH brute force campaign detected on June 15.",
    threat_level: "high" as ThreatLevel,
    is_published: true,
    created_at: "2025-06-15T16:45:00Z",
    author: "John Doe",
    scan_count: 3,
  },
  {
    id: 5,
    title: "SSL/TLS Configuration Review",
    description: "Audit of all public-facing SSL certificates and cipher configurations.",
    threat_level: "low" as ThreatLevel,
    is_published: false,
    created_at: "2025-06-10T10:00:00Z",
    author: "John Doe",
    scan_count: 22,
  },
];

const SUMMARY_STATS = [
  { label: "Total Reports", value: "24", icon: <FileText size={16} />, color: "text-neon-green" },
  { label: "Published", value: "18", icon: <Eye size={16} />, color: "text-cyan" },
  { label: "This Month", value: "7", icon: <Calendar size={16} />, color: "text-yellow-400" },
  { label: "Avg. Score", value: "B+", icon: <TrendingUp size={16} />, color: "text-neon-green" },
];

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric"
  });
}

export default function ReportsPage() {
  return (
    <DashboardLayout>
      <PageHeader
        title="Security Reports"
        subtitle="Generate, manage, and share professional cybersecurity reports."
        accent="green"
        actions={
          <Button variant="primary" icon={<Plus size={14} />}>
            New Report
          </Button>
        }
      />

      {/* ── Summary Stats ─────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {SUMMARY_STATS.map(({ label, value, icon, color }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
          >
            <GlassCard className="flex items-center gap-3" padding="md">
              <div className={`${color} opacity-60`}>{icon}</div>
              <div>
                <p className="text-xl font-black text-white">{value}</p>
                <p className="text-[11px] text-white/40">{label}</p>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* ── Search + Filter bar ────────────────────────────── */}
      <GlassCard className="mb-6" padding="sm">
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/25" />
            <input
              type="text"
              placeholder="Search reports..."
              className="input-field pl-9 py-2 text-sm"
            />
          </div>
          <Button variant="ghost" icon={<Filter size={14} />} size="sm">
            Filter
          </Button>
          <Button variant="secondary" icon={<Download size={14} />} size="sm">
            Export All
          </Button>
        </div>
      </GlassCard>

      {/* ── Reports Table ─────────────────────────────────── */}
      <GlassCard padding="none">
        <div className="px-5 py-4 border-b border-white/[0.06]">
          <h2 className="text-sm font-bold text-white">All Reports</h2>
          <p className="text-xs text-white/35 mt-0.5">{SAMPLE_REPORTS.length} reports total</p>
        </div>

        <div className="divide-y divide-white/[0.04]">
          {SAMPLE_REPORTS.map((report, i) => (
            <motion.div
              key={report.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="flex items-start gap-4 px-5 py-4 hover:bg-white/[0.02] transition-colors group"
            >
              {/* Icon */}
              <div className="p-2 rounded-lg bg-neon-green/10 flex-shrink-0 mt-0.5">
                <FileText size={14} className="text-neon-green" />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start gap-3 flex-wrap">
                  <p className="text-sm font-semibold text-white group-hover:text-neon-green transition-colors">
                    {report.title}
                  </p>
                  <ThreatBadge level={report.threat_level} />
                  {report.is_published ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-neon-green/10 text-neon-green border border-neon-green/20">
                      Published
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/5 text-white/30 border border-white/10">
                      Draft
                    </span>
                  )}
                </div>
                <p className="text-xs text-white/40 mt-1 line-clamp-1">{report.description}</p>
                <div className="flex items-center gap-4 mt-2">
                  <span className="text-[11px] text-white/25">{formatDate(report.created_at)}</span>
                  <span className="text-[11px] text-white/25">by {report.author}</span>
                  <span className="text-[11px] text-white/25">{report.scan_count} scans included</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                <button className="p-1.5 rounded-lg text-white/30 hover:text-white hover:bg-white/5 transition-colors" aria-label="View report">
                  <Eye size={13} />
                </button>
                <button className="p-1.5 rounded-lg text-white/30 hover:text-white hover:bg-white/5 transition-colors" aria-label="Download report">
                  <Download size={13} />
                </button>
                <button className="p-1.5 rounded-lg text-white/30 hover:text-red-400 hover:bg-red-500/5 transition-colors" aria-label="Delete report">
                  <Trash2 size={13} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </DashboardLayout>
  );
}
