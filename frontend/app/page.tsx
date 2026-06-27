/**
 * CyberGuard AI — Home / Landing Page
 * Full-page marketing hero with animated grid, feature cards, and CTA.
 */
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Shield,
  Network,
  Globe,
  Bot,
  FileText,
  ArrowRight,
  Zap,
  Lock,
  Eye,
  ChevronRight,
  Activity,
  AlertTriangle,
} from "lucide-react";

// ── Feature Data ──────────────────────────────────────────────
const FEATURES = [
  {
    icon: Network,
    title: "Network Scanner",
    description: "Discover open ports, services, and vulnerabilities across your entire network infrastructure.",
    color: "green" as const,
    href: "/network-scanner",
  },
  {
    icon: Globe,
    title: "Website Scanner",
    description: "Detect SQL injections, XSS vulnerabilities, misconfigurations, and security headers.",
    color: "cyan" as const,
    href: "/website-scanner",
  },
  {
    icon: Bot,
    title: "AI Assistant",
    description: "Powered by Google Gemini — get expert threat analysis, CVE explanations, and remediation advice.",
    color: "green" as const,
    href: "/ai-assistant",
  },
  {
    icon: FileText,
    title: "Security Reports",
    description: "Generate comprehensive security reports with vulnerability details and actionable recommendations.",
    color: "cyan" as const,
    href: "/reports",
  },
];

const STATS = [
  { label: "Threats Detected", value: "12,847", icon: AlertTriangle },
  { label: "Scans Completed", value: "4,231", icon: Activity },
  { label: "Vulnerabilities Fixed", value: "98.7%", icon: Shield },
  { label: "Uptime", value: "99.99%", icon: Zap },
];

// ── Animation Variants ────────────────────────────────────────
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } },
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-bg-base overflow-x-hidden">
      {/* ── Navbar ─────────────────────────────────────────── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 h-16 bg-bg-base/80 backdrop-blur-glass border-b border-white/[0.06]">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="relative">
            <div className="w-8 h-8 rounded-lg bg-neon-green/10 border border-neon-green/30 flex items-center justify-center">
              <Shield className="w-4.5 h-4.5 text-neon-green" size={18} />
            </div>
            <div className="absolute inset-0 rounded-lg blur-md bg-neon-green/20" />
          </div>
          <span className="text-sm font-bold text-white">CyberGuard <span className="text-neon-green">AI</span></span>
        </Link>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-6">
          {["Features", "Dashboard", "Reports"].map((item) => (
            <Link
              key={item}
              href={item === "Features" ? "#features" : `/${item.toLowerCase()}`}
              className="text-sm text-white/50 hover:text-white transition-colors font-medium"
            >
              {item}
            </Link>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden sm:block text-sm font-semibold text-white/60 hover:text-white transition-colors"
          >
            Sign In
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold text-bg-base bg-neon-green hover:bg-neon-green/90 transition-all shadow-neon-green-sm"
          >
            Launch Dashboard
            <ArrowRight size={14} />
          </Link>
        </div>
      </nav>

      {/* ── Hero Section ───────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
        {/* Animated background grid */}
        <div className="absolute inset-0 hero-grid opacity-40" />

        {/* Gradient blobs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-green/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />

        {/* Scan line effect */}
        <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-green/30 to-transparent animate-scan-line pointer-events-none" />

        <motion.div
          variants={stagger}
          initial="initial"
          animate="animate"
          className="relative text-center px-4 max-w-5xl mx-auto"
        >
          {/* Badge */}
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neon-green/10 border border-neon-green/25 text-xs font-semibold text-neon-green">
              <div className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" />
              AI-Powered Cybersecurity Platform
              <ChevronRight size={12} />
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            variants={fadeInUp}
            className="text-5xl md:text-7xl font-black text-white leading-[1.05] tracking-tight mb-6"
          >
            Defend Your{" "}
            <span className="relative">
              <span className="text-gradient-neon">Digital</span>
            </span>
            {" "}
            <br />
            <span className="text-neon-green [text-shadow:0_0_40px_rgba(0,255,65,0.5)]">
              Infrastructure
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeInUp}
            className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            CyberGuard AI combines advanced network scanning, real-time threat detection,
            and Google Gemini AI analysis into one powerful SOC platform.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-bold text-bg-base bg-gradient-to-br from-neon-green to-neon-green-600 shadow-neon-green hover:shadow-[0_0_40px_rgba(0,255,65,0.5)] transition-all hover:-translate-y-0.5"
            >
              <Shield size={16} />
              Enter Dashboard
              <ArrowRight size={14} />
            </Link>
            <Link
              href="/ai-assistant"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-bold text-white bg-white/5 border border-white/10 hover:bg-white/10 hover:border-cyan/30 hover:text-cyan transition-all"
            >
              <Bot size={16} />
              Try AI Assistant
            </Link>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            variants={fadeInUp}
            className="flex items-center justify-center gap-6 mt-12 flex-wrap"
          >
            {[
              { icon: Lock, label: "JWT Secured" },
              { icon: Zap, label: "Real-time Detection" },
              { icon: Eye, label: "AI-Powered Analysis" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-1.5 text-xs text-white/30">
                <Icon size={12} className="text-neon-green/60" />
                {label}
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* ── Stats Bar ──────────────────────────────────────── */}
      <section className="py-16 px-4 border-y border-white/[0.06] bg-bg-surface/50">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {STATS.map(({ label, value, icon: Icon }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <Icon size={20} className="text-neon-green mx-auto mb-3 opacity-60" />
              <p className="text-3xl font-black text-white tracking-tight">{value}</p>
              <p className="text-xs text-white/40 font-medium mt-1">{label}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── Features Section ────────────────────────────────── */}
      <section id="features" className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-xs font-bold text-neon-green tracking-widest uppercase mb-4">
              Platform Capabilities
            </p>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              Everything You Need to Stay Secure
            </h2>
            <p className="text-white/40 max-w-lg mx-auto">
              A complete cybersecurity operations toolkit built for modern security teams.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {FEATURES.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -4 }}
                >
                  <Link href={feature.href}>
                    <div className="group h-full p-6 rounded-2xl bg-bg-surface border border-white/[0.07] hover:border-neon-green/20 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,255,65,0.08)] cursor-pointer">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${
                        feature.color === "green" ? "bg-neon-green/10" : "bg-cyan/10"
                      }`}>
                        <Icon size={20} className={feature.color === "green" ? "text-neon-green" : "text-cyan"} />
                      </div>
                      <h3 className="text-base font-bold text-white mb-2 group-hover:text-neon-green transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-white/40 leading-relaxed">{feature.description}</p>
                      <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-neon-green opacity-0 group-hover:opacity-100 transition-opacity">
                        Explore <ArrowRight size={12} />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CTA Section ────────────────────────────────────── */}
      <section className="py-24 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center p-12 rounded-3xl bg-bg-surface border border-white/[0.07] relative overflow-hidden"
        >
          {/* Background glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-neon-green/5 to-cyan/5" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-neon-green/50 to-transparent" />

          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-neon-green/10 border border-neon-green/20 flex items-center justify-center mx-auto mb-6">
              <Shield size={28} className="text-neon-green" />
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              Start Protecting Your Systems
            </h2>
            <p className="text-white/40 mb-8 max-w-md mx-auto">
              Sign in to your account and access the full power of the CyberGuard AI security platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/login"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-sm font-bold text-bg-base bg-neon-green shadow-neon-green hover:shadow-[0_0_40px_rgba(0,255,65,0.5)] transition-all hover:-translate-y-0.5"
              >
                <Lock size={16} />
                Get Started Free
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-sm font-bold text-white bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
              >
                View Demo
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── Footer ─────────────────────────────────────────── */}
      <footer className="border-t border-white/[0.06] py-8 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Shield size={16} className="text-neon-green" />
            <span className="text-sm font-semibold text-white/60">CyberGuard AI</span>
          </div>
          <p className="text-xs text-white/25">
            © 2025 CyberGuard AI. Built for security professionals.
          </p>
        </div>
      </footer>
    </div>
  );
}
