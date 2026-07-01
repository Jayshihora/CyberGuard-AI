"use client";

/**
 * CyberGuard AI — Enterprise Login Page
 * Split panel: animated branding left, secure form right.
 */
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield, Mail, Lock, Eye, EyeOff, ArrowRight,
  AlertCircle, Activity, Cpu, Globe, Zap, CheckCircle2,
} from "lucide-react";

// ── Terminal lines ─────────────────────────────────────────────
const TERMINAL_LINES = [
  { text: "$ cyberguard --init --secure-mode", type: "prompt" },
  { text: "  Loading threat intelligence database...", type: "output" },
  { text: "  [OK] 4.2M CVE records loaded", type: "success" },
  { text: "  [OK] AI models initialized", type: "success" },
  { text: "  [OK] Network monitoring active", type: "success" },
  { text: "$ status --all", type: "prompt" },
  { text: "  IDS Engine: ONLINE ●", type: "output" },
  { text: "  Threat Feed: LIVE ●", type: "output" },
  { text: "  AI Analysis: READY ●", type: "output" },
  { text: "  System status: PROTECTED", type: "success" },
];

function Terminal() {
  const [lines, setLines] = useState<typeof TERMINAL_LINES>([]);
  const [cursor, setCursor] = useState(true);

  useEffect(() => {
    let i = 0;
    const addLine = () => {
      if (i < TERMINAL_LINES.length) {
        setLines((prev) => [...prev, TERMINAL_LINES[i]]);
        i++;
        setTimeout(addLine, 350 + Math.random() * 200);
      } else {
        // Loop
        setTimeout(() => { setLines([]); i = 0; addLine(); }, 3000);
      }
    };
    const t = setTimeout(addLine, 600);
    const blink = setInterval(() => setCursor((c) => !c), 500);
    return () => { clearTimeout(t); clearInterval(blink); };
  }, []);

  return (
    <div className="terminal-window" style={{ maxWidth: 380, width: "100%" }}>
      <div className="terminal-header">
        <div className="terminal-dot" style={{ background: "#ff5f57" }} />
        <div className="terminal-dot" style={{ background: "#ffbd2e" }} />
        <div className="terminal-dot" style={{ background: "#28ca41" }} />
        <span style={{ marginLeft: "0.5rem", fontSize: "0.7rem", color: "rgba(255,255,255,0.3)" }}>
          cyberguard — bash
        </span>
      </div>
      <div className="terminal-body" style={{ minHeight: 180 }}>
        {lines.map((line, i) => (
          <div key={i}>
            <span
              style={{
                color: line.type === "prompt" ? "#00FF41"
                  : line.type === "success" ? "#4ade80"
                  : "rgba(255,255,255,0.55)",
              }}
            >
              {line.text}
            </span>
          </div>
        ))}
        <span style={{ color: "#00FF41", opacity: cursor ? 1 : 0 }}>▌</span>
      </div>
    </div>
  );
}

// ── Cyber grid canvas ──────────────────────────────────────────
function CyberGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let offset = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();

    const draw = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const size = 50;
      ctx.strokeStyle = "rgba(0,255,65,0.04)";
      ctx.lineWidth = 0.5;

      const startX = (-offset % size) - size;
      for (let x = startX; x < canvas.width + size; x += size) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
      }
      const startY = (offset % size) - size;
      for (let y = startY; y < canvas.height + size; y += size) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
      }
      offset += 0.2;
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
    />
  );
}

// ── Main Login Form ────────────────────────────────────────────
export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !password) { setError("Please fill in all fields."); return; }
    setError(""); setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1600));
    setSuccess(true);
    setTimeout(() => { window.location.href = "/dashboard"; }, 700);
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", background: "#0a0a0f", overflow: "hidden" }}>
      {/* ── Left: Branding Panel ─────────────────────────── */}
      <div
        className="hidden lg:flex"
        style={{
          width: "48%",
          position: "relative",
          flexDirection: "column",
          padding: "2.5rem",
          background: "#0d0d18",
          borderRight: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <CyberGrid />
        {/* Gradient overlay */}
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 60% at 20% 30%, rgba(0,255,65,0.06), transparent 60%)", pointerEvents: "none" }} />

        <div style={{ position: "relative", display: "flex", flexDirection: "column", height: "100%" }}>
          {/* Logo */}
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.75rem", textDecoration: "none" }}>
            <div style={{ position: "relative" }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(0,255,65,0.1)", border: "1px solid rgba(0,255,65,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Shield size={20} color="#00FF41" />
              </div>
              <div style={{ position: "absolute", inset: 0, borderRadius: 10, background: "rgba(0,255,65,0.15)", filter: "blur(8px)" }} />
            </div>
            <div>
              <p style={{ fontSize: "0.9375rem", fontWeight: 800, color: "#fff", lineHeight: 1 }}>CyberGuard</p>
              <p style={{ fontSize: "0.625rem", fontWeight: 700, color: "#00FF41", letterSpacing: "0.1em", textTransform: "uppercase" }}>AI Security Platform</p>
            </div>
          </Link>

          {/* Center content */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2rem" }}>
            {/* Animated shield */}
            <motion.div
              animate={{ y: [-8, 8, -8] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              style={{ position: "relative" }}
            >
              <div style={{ width: 100, height: 100, borderRadius: 24, background: "rgba(0,255,65,0.08)", border: "1px solid rgba(0,255,65,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Shield size={48} color="#00FF41" />
              </div>
              <div style={{ position: "absolute", inset: 0, borderRadius: 24, background: "rgba(0,255,65,0.12)", filter: "blur(20px)" }} />
              {/* Ping rings */}
              {[1, 2].map((i) => (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    inset: -i * 16,
                    borderRadius: 24 + i * 8,
                    border: "1px solid rgba(0,255,65,0.12)",
                    animation: `ping-slow ${1.5 + i * 0.8}s ease-out infinite`,
                    animationDelay: `${i * 0.4}s`,
                  }}
                />
              ))}
            </motion.div>

            <div style={{ textAlign: "center" }}>
              <h2 style={{ fontSize: "1.75rem", fontWeight: 800, color: "#fff", letterSpacing: "-0.02em", marginBottom: "0.5rem" }}>
                Secure Access<br />
                <span style={{ color: "#00FF41" }}>Starts Here</span>
              </h2>
              <p style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.4)", maxWidth: 280, lineHeight: 1.6 }}>
                Sign in to access real-time threat intelligence, AI-powered analysis, and your security operations center.
              </p>
            </div>

            {/* Terminal */}
            <Terminal />
          </div>

          {/* Bottom stats */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.75rem" }}>
            {[
              { label: "Uptime", value: "99.99%", icon: <Activity size={14} /> },
              { label: "Response", value: "<1ms", icon: <Zap size={14} /> },
              { label: "Assets", value: "10K+", icon: <Cpu size={14} /> },
            ].map(({ label, value, icon }) => (
              <div key={label} style={{ padding: "0.75rem", borderRadius: 10, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", textAlign: "center" }}>
                <div style={{ display: "flex", justifyContent: "center", color: "#00FF41", marginBottom: "0.25rem", opacity: 0.7 }}>{icon}</div>
                <p style={{ fontSize: "1rem", fontWeight: 800, color: "#00FF41" }}>{value}</p>
                <p style={{ fontSize: "0.6875rem", color: "rgba(255,255,255,0.3)", marginTop: "0.125rem" }}>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Right: Login Form ─────────────────────────────── */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "1.5rem", position: "relative" }}>
        {/* Background decoration */}
        <div style={{ position: "absolute", top: 0, right: 0, width: 400, height: 400, background: "radial-gradient(circle, rgba(0,212,255,0.05), transparent)", pointerEvents: "none" }} />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          style={{ width: "100%", maxWidth: 440 }}
        >
          {/* Mobile logo */}
          <div className="flex lg:hidden" style={{ alignItems: "center", gap: "0.625rem", marginBottom: "2rem" }}>
            <Shield size={20} color="#00FF41" />
            <span style={{ fontWeight: 800, color: "#fff" }}>CyberGuard AI</span>
          </div>

          {/* Header */}
          <div style={{ marginBottom: "2rem" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "0.375rem", padding: "0.25rem 0.75rem", borderRadius: 9999, background: "rgba(0,255,65,0.08)", border: "1px solid rgba(0,255,65,0.2)", marginBottom: "1rem" }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#00FF41", animation: "pulse-dot 2s ease-in-out infinite" }} />
              <span style={{ fontSize: "0.6875rem", fontWeight: 700, color: "#00FF41", letterSpacing: "0.08em" }}>SECURE LOGIN</span>
            </div>
            <h1 style={{ fontSize: "1.875rem", fontWeight: 800, color: "#fff", letterSpacing: "-0.02em", marginBottom: "0.375rem" }}>Welcome back</h1>
            <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.4)" }}>Sign in to your security operations center</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {/* Error */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.75rem 1rem", borderRadius: 10, background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", color: "#f87171", fontSize: "0.875rem" }}
                >
                  <AlertCircle size={14} />
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Email */}
            <div>
              <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 600, color: "rgba(255,255,255,0.45)", marginBottom: "0.5rem", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Email Address
              </label>
              <div style={{ position: "relative" }}>
                <Mail size={14} style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.25)" }} />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="analyst@cyberguard.ai"
                  className="input-field"
                  style={{ paddingLeft: "2.75rem" }}
                  autoComplete="email"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                <label style={{ fontSize: "0.75rem", fontWeight: 600, color: "rgba(255,255,255,0.45)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  Password
                </label>
                <button type="button" style={{ fontSize: "0.8125rem", fontWeight: 600, color: "#00FF41", background: "none", border: "none", cursor: "pointer" }}>
                  Forgot password?
                </button>
              </div>
              <div style={{ position: "relative" }}>
                <Lock size={14} style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.25)" }} />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••"
                  className="input-field"
                  style={{ paddingLeft: "2.75rem", paddingRight: "3rem" }}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ position: "absolute", right: "0.875rem", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "rgba(255,255,255,0.3)", cursor: "pointer" }}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Remember me */}
            <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
              <button
                type="button"
                onClick={() => setRememberMe(!rememberMe)}
                style={{
                  width: 18, height: 18,
                  borderRadius: 5,
                  border: `1.5px solid ${rememberMe ? "#00FF41" : "rgba(255,255,255,0.2)"}`,
                  background: rememberMe ? "rgba(0,255,65,0.15)" : "transparent",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  cursor: "pointer", flexShrink: 0, transition: "all 150ms ease",
                }}
              >
                {rememberMe && <CheckCircle2 size={10} color="#00FF41" />}
              </button>
              <label style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.45)", cursor: "pointer" }} onClick={() => setRememberMe(!rememberMe)}>
                Keep me signed in for 30 days
              </label>
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={isLoading || success}
              whileHover={!isLoading ? { scale: 1.01, y: -1 } : undefined}
              whileTap={!isLoading ? { scale: 0.99 } : undefined}
              style={{
                width: "100%",
                display: "flex", alignItems: "center", justifyContent: "center",
                gap: "0.625rem",
                padding: "0.875rem",
                borderRadius: "0.875rem",
                fontWeight: 700,
                fontSize: "0.9375rem",
                color: "#0a0a0f",
                background: success
                  ? "linear-gradient(135deg, #22c55e, #16a34a)"
                  : "linear-gradient(135deg, #00FF41, #00cc33)",
                border: "none",
                cursor: isLoading || success ? "not-allowed" : "pointer",
                boxShadow: "0 0 24px rgba(0,255,65,0.35)",
                transition: "all 200ms ease",
              }}
            >
              {isLoading ? (
                <div style={{ width: 18, height: 18, border: "2.5px solid rgba(0,0,0,0.2)", borderTopColor: "#0a0a0f", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />
              ) : success ? (
                <><CheckCircle2 size={17} /> Redirecting...</>
              ) : (
                <><Lock size={16} /> Sign In Securely <ArrowRight size={15} /></>
              )}
            </motion.button>
          </form>

          {/* Register link */}
          <p style={{ textAlign: "center", fontSize: "0.875rem", color: "rgba(255,255,255,0.3)", marginTop: "1.5rem" }}>
            Don&apos;t have an account?{" "}
            <Link href="/register" style={{ fontWeight: 600, color: "#00FF41", textDecoration: "none" }}>
              Request Access
            </Link>
          </p>

          {/* Security notice */}
          <div style={{ marginTop: "1.5rem", display: "flex", alignItems: "flex-start", gap: "0.625rem", padding: "0.75rem", borderRadius: 10, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>
            <Shield size={12} color="rgba(0,255,65,0.5)" style={{ flexShrink: 0, marginTop: 2 }} />
            <p style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.25)", lineHeight: 1.5 }}>
              Protected by AES-256 encryption and JWT authentication. All sessions are logged and monitored for security.
            </p>
          </div>

          {/* Trust badges */}
          <div style={{ marginTop: "1.25rem", display: "flex", alignItems: "center", justifyContent: "center", gap: "1.25rem", flexWrap: "wrap" }}>
            {["SOC 2 Type II", "ISO 27001", "GDPR"].map((badge) => (
              <span key={badge} style={{ fontSize: "0.6875rem", color: "rgba(255,255,255,0.2)", fontWeight: 600 }}>
                {badge}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
