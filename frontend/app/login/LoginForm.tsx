"use client";

/**
 * LoginForm — Interactive login form client component.
 * Handles form state, validation feedback, and submit animation.
 */
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Shield,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
  Activity,
} from "lucide-react";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    setError("");
    setIsLoading(true);
    // Simulated auth — replace with real API call
    await new Promise((r) => setTimeout(r, 1500));
    setIsLoading(false);
    window.location.href = "/dashboard";
  }

  return (
    <div className="min-h-screen bg-bg-base flex overflow-hidden">
      {/* ── Left panel — Branding ────────────────────────── */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-bg-surface border-r border-white/[0.06] flex-col p-12">
        {/* Animated grid bg */}
        <div className="absolute inset-0 hero-grid opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-br from-neon-green/5 to-transparent" />

        {/* Scan line */}
        <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-green/30 to-transparent animate-scan-line pointer-events-none" />

        <div className="relative flex-1 flex flex-col">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 mb-auto">
            <div className="relative">
              <div className="w-9 h-9 rounded-xl bg-neon-green/10 border border-neon-green/30 flex items-center justify-center">
                <Shield size={20} className="text-neon-green" />
              </div>
              <div className="absolute inset-0 rounded-xl blur-lg bg-neon-green/20" />
            </div>
            <div>
              <p className="text-base font-bold text-white">CyberGuard</p>
              <p className="text-[11px] font-semibold text-neon-green tracking-widest uppercase">
                AI Platform
              </p>
            </div>
          </Link>

          {/* Center illustration */}
          <div className="flex-1 flex flex-col items-center justify-center text-center">
            {/* Animated shield */}
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative mb-8"
            >
              <div className="w-32 h-32 rounded-3xl bg-neon-green/10 border border-neon-green/20 flex items-center justify-center">
                <Shield size={56} className="text-neon-green" />
              </div>
              <div className="absolute inset-0 rounded-3xl blur-2xl bg-neon-green/15" />
            </motion.div>

            <h2 className="text-3xl font-black text-white mb-4 leading-tight">
              Secure Access<br />
              <span className="text-neon-green">Starts Here</span>
            </h2>
            <p className="text-white/40 text-sm max-w-xs leading-relaxed">
              Sign in to access real-time threat intelligence, network scanning,
              and AI-powered security analysis.
            </p>
          </div>

          {/* Bottom stats */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Protected", value: "99.9%" },
              { label: "Uptime", value: "24/7" },
              { label: "Response", value: "<1ms" },
            ].map(({ label, value }) => (
              <div key={label} className="text-center p-3 rounded-xl bg-white/3 border border-white/[0.06]">
                <p className="text-base font-black text-neon-green">{value}</p>
                <p className="text-[11px] text-white/30 mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Right panel — Login form ─────────────────────── */}
      <div className="flex-1 flex items-center justify-center p-6 relative">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan/5 rounded-full blur-3xl" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-8 h-8 rounded-lg bg-neon-green/10 border border-neon-green/30 flex items-center justify-center">
              <Shield size={16} className="text-neon-green" />
            </div>
            <span className="text-sm font-bold text-white">CyberGuard AI</span>
          </div>

          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-neon-green/10 border border-neon-green/20">
                <Activity size={10} className="text-neon-green animate-pulse" />
                <span className="text-[10px] font-bold text-neon-green uppercase tracking-wider">
                  Secure Login
                </span>
              </div>
            </div>
            <h1 className="text-3xl font-black text-white">Welcome Back</h1>
            <p className="text-white/40 text-sm mt-2">
              Enter your credentials to access the platform.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Error */}
            {error && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
              >
                <AlertCircle size={14} />
                {error}
              </motion.div>
            )}

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-white/50 mb-2 uppercase tracking-wider">
                Email Address
              </label>
              <div className="relative">
                <Mail size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/25" />
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="analyst@cyberguard.ai"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field pl-10"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="password" className="text-xs font-semibold text-white/50 uppercase tracking-wider">
                  Password
                </label>
                <button type="button" className="text-xs font-semibold text-neon-green hover:text-neon-green/80 transition-colors">
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/25" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field pl-10 pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/25 hover:text-white/60 transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>

            {/* Remember me */}
            <div className="flex items-center gap-2.5">
              <input
                id="remember"
                type="checkbox"
                className="w-4 h-4 rounded border border-white/20 bg-white/5 accent-neon-green cursor-pointer"
              />
              <label htmlFor="remember" className="text-sm text-white/40 cursor-pointer">
                Keep me signed in for 30 days
              </label>
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={isLoading}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl font-bold text-sm text-bg-base bg-gradient-to-br from-neon-green to-neon-green-600 shadow-neon-green hover:shadow-[0_0_30px_rgba(0,255,65,0.5)] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-bg-base/30 border-t-bg-base rounded-full animate-spin" />
                  Authenticating...
                </div>
              ) : (
                <>
                  <Lock size={15} />
                  Sign In Securely
                  <ArrowRight size={14} />
                </>
              )}
            </motion.button>
          </form>

          {/* Register link */}
          <p className="text-center text-sm text-white/30 mt-6">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="font-semibold text-neon-green hover:text-neon-green/80 transition-colors">
              Request Access
            </Link>
          </p>

          {/* Security notice */}
          <div className="mt-8 flex items-center gap-2 p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
            <Shield size={12} className="text-neon-green/60 flex-shrink-0" />
            <p className="text-[11px] text-white/25">
              Protected by JWT authentication with AES-256 encryption. All sessions are logged.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
