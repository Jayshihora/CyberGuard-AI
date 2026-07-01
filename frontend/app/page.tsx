'use client';

/**
 * CyberGuard AI — Enterprise Landing Page
 * CrowdStrike-quality cyber security marketing page.
 */

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useInView } from 'framer-motion';
import {
  Shield,
  ShieldCheck,
  ShieldAlert,
  Zap,
  Eye,
  Lock,
  Globe,
  Activity,
  Terminal,
  Cpu,
  Network,
  AlertTriangle,
  CheckCircle,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  ArrowRight,
  TrendingUp,
  Server,
  Layers,
  Search,
  Bell,
  Star,
  Users,
  BarChart3,
  Radio,
  Wifi,
  Database,
} from 'lucide-react';
import Link from 'next/link';

// -------------------------------------------------------------
// REUSABLE LAYOUT CONTAINER
// -------------------------------------------------------------
function Container({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`landing-container ${className}`.trim()}>
      {children}
    </div>
  );
}

// -------------------------------------------------------------
// INLINE ANIMATED COUNTER (no external import)
// -------------------------------------------------------------
function AnimatedStat({
  value,
  suffix = '',
  prefix = '',
  decimals = 0,
  label,
  sublabel,
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  label: string;
  sublabel?: string;
}) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const motionVal = useMotionValue(0);
  const springVal = useSpring(motionVal, { damping: 60, stiffness: 80 });
  const isInView = useInView(spanRef, { once: true, margin: '-60px' });

  useEffect(() => {
    if (isInView) motionVal.set(value);
  }, [isInView, value, motionVal]);

  useEffect(() => {
    return springVal.on('change', (latest) => {
      if (spanRef.current) {
        spanRef.current.textContent = prefix + latest.toFixed(decimals) + suffix;
      }
    });
  }, [springVal, prefix, suffix, decimals]);

  return (
    <motion.div
      className="flex flex-col items-center text-center"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      style={{
        minHeight: 220,
        justifyContent: 'center',
        padding: '3rem 2rem',
      }}
    >
      <span
        ref={spanRef}
        style={{
          fontSize: 'clamp(2rem, 4vw, 3rem)',
          fontWeight: 800,
          background: 'linear-gradient(135deg, #00FF41, #00D4FF)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          lineHeight: 1.1,
          fontFamily: "'Inter', sans-serif",
        }}
      >
        {prefix}0{suffix}
      </span>
      <span
        style={{
          fontSize: '1rem',
          fontWeight: 700,
          color: '#e8e8f0',
          marginTop: '1rem',
        }}
      >
        {label}
      </span>
      {sublabel && (
        <span style={{ fontSize: '0.8125rem', color: '#8888a8', marginTop: '0.5rem' }}>
          {sublabel}
        </span>
      )}
    </motion.div>
  );
}

// -------------------------------------------------------------
// NAVBAR
// -------------------------------------------------------------
const NAV_LINKS = [
  { label: 'Platform', href: '#features' },
  { label: 'Solutions', href: '#modules' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Documentation', href: '#faq' },
];

function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        top: 22,
        background: scrolled
          ? 'rgba(10,10,15,0.9)'
          : 'rgba(10,10,15,0.58)',
        backdropFilter: 'blur(22px) saturate(140%)',
        WebkitBackdropFilter: 'blur(22px) saturate(140%)',
        borderBottom: scrolled
          ? '1px solid rgba(0,255,65,0.12)'
          : '1px solid rgba(255,255,255,0.04)',
        boxShadow: scrolled
          ? '0 18px 48px rgba(0,0,0,0.28)'
          : '0 10px 32px rgba(0,0,0,0.18)',
      }}
    >
      <Container>
        <div
	          style={{
	            height: 76,
	            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) minmax(max-content, 1fr) minmax(0, 1fr)',
            alignItems: 'center',
            columnGap: '1.5rem',
	          }}
	        >
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center"
          style={{
            justifySelf: 'start',
            gap: '0.75rem',
            minHeight: 44,
            padding: '0.25rem 0',
            textDecoration: 'none',
          }}
        >
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              background: 'linear-gradient(135deg, #00FF41, #00cc34)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 16px rgba(0,255,65,0.4)',
              flexShrink: 0,
            }}
          >
            <Shield size={18} color="#0a0a0f" strokeWidth={2.5} />
          </div>
          <span
            style={{
              fontWeight: 800,
              fontSize: '1.0625rem',
              color: '#e8e8f0',
              letterSpacing: '-0.02em',
              lineHeight: 1,
              display: 'inline-flex',
              alignItems: 'baseline',
              whiteSpace: 'nowrap',
            }}
          >
            CyberGuard<span style={{ color: '#00FF41' }}> AI</span>
          </span>
        </Link>

        {/* Desktop Nav */}
	        <div
	          className="hidden lg:flex items-center"
	          style={{
	            justifySelf: 'center',
	            justifyContent: 'center',
	            gap: 'clamp(2rem, 3vw, 2.5rem)',
	            width: '100%',
	          }}
	        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              style={{
                color: '#8888a8',
                fontSize: '0.875rem',
                fontWeight: 600,
                lineHeight: 1,
                padding: '0.75rem 0',
                borderRadius: 8,
                textDecoration: 'none',
                transition: 'color 200ms, opacity 200ms',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = '#e8e8f0';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = '#8888a8';
              }}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA Buttons */}
	        <div
	          className="hidden lg:flex items-center"
	          style={{ justifySelf: 'end', justifyContent: 'flex-end', gap: '0.875rem', width: '100%' }}
	        >
          <Link
            href="/dashboard"
            style={{
              color: '#8888a8',
              fontSize: '0.875rem',
              fontWeight: 600,
              lineHeight: 1,
              padding: '0.75rem 0.875rem',
              borderRadius: 8,
              textDecoration: 'none',
              transition: 'color 200ms',
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = '#e8e8f0')}
            onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = '#8888a8')}
          >
            Sign In
          </Link>
          <Link
            href="/dashboard"
            style={{
              background: 'linear-gradient(135deg, #00FF41, #00cc34)',
              color: '#0a0a0f',
              fontSize: '0.875rem',
              fontWeight: 700,
              lineHeight: 1,
              padding: '0.75rem 1.125rem',
              borderRadius: 9,
              textDecoration: 'none',
              boxShadow: '0 0 20px rgba(0,255,65,0.3)',
              transition: 'box-shadow 200ms, transform 200ms',
              display: 'flex',
              alignItems: 'center',
              gap: '0.375rem',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 0 30px rgba(0,255,65,0.5)';
              (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 0 20px rgba(0,255,65,0.3)';
              (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
            }}
          >
            Launch Platform
            <ArrowRight size={14} strokeWidth={2.5} />
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="lg:hidden flex items-center justify-center"
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{
            justifySelf: 'end',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 8,
            width: 42,
            height: 42,
            color: '#e8e8f0',
            cursor: 'pointer',
          }}
          aria-label="Toggle menu"
          id="nav-mobile-toggle"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        </div>
      </Container>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              background: 'rgba(10,10,15,0.98)',
              borderTop: '1px solid rgba(255,255,255,0.06)',
              overflow: 'hidden',
            }}
          >
            <Container className="flex flex-col gap-2 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    color: '#8888a8',
                    fontSize: '0.9375rem',
                    fontWeight: 500,
                    padding: '0.6rem 0.75rem',
                    borderRadius: 8,
                    textDecoration: 'none',
                  }}
                >
                  {link.label}
                </a>
              ))}
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', margin: '0.5rem 0' }} />
              <Link
                href="/dashboard"
                style={{
                  background: 'linear-gradient(135deg, #00FF41, #00cc34)',
                  color: '#0a0a0f',
                  fontSize: '0.9375rem',
                  fontWeight: 700,
                  padding: '0.65rem 1rem',
                  borderRadius: 9,
                  textDecoration: 'none',
                  textAlign: 'center',
                }}
              >
                Launch Platform
              </Link>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

// -------------------------------------------------------------
// ANIMATED CANVAS GRID (Hero Background)
// -------------------------------------------------------------
function CyberGridCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let offset = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const CELL = 60;
    const GREEN = 'rgba(0,255,65,';
    const CYAN = 'rgba(0,212,255,';

    const draw = () => {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Moving grid
      ctx.strokeStyle = `${GREEN}0.045)`;
      ctx.lineWidth = 1;
      const startY = -(offset % CELL);

      for (let x = 0; x <= canvas.width; x += CELL) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = startY; y <= canvas.height; y += CELL) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Glowing intersection dots
      for (let x = 0; x <= canvas.width; x += CELL) {
        for (let y = startY; y <= canvas.height; y += CELL) {
          const pulse = (Math.sin((Date.now() / 1200) + x * 0.01 + y * 0.01) + 1) / 2;
          const alpha = 0.04 + pulse * 0.1;
          ctx.fillStyle = `${x % (CELL * 3) === 0 ? CYAN : GREEN}${alpha})`;
          ctx.beginPath();
          ctx.arc(x, y, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Scan line
      const scanY = ((Date.now() / 30) % (canvas.height + 100)) - 50;
      const gradient = ctx.createLinearGradient(0, scanY - 40, 0, scanY + 40);
      gradient.addColorStop(0, 'rgba(0,255,65,0)');
      gradient.addColorStop(0.5, 'rgba(0,255,65,0.06)');
      gradient.addColorStop(1, 'rgba(0,255,65,0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, scanY - 40, canvas.width, 80);

      offset += 0.4;
      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
    />
  );
}

// -------------------------------------------------------------
// FLOATING PARTICLES
// -------------------------------------------------------------
const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  x: `${((i * 37 + 11) % 100).toFixed(2)}%`,
  y: `${((i * 53 + 17) % 100).toFixed(2)}%`,
  size: ((i * 29) % 40) / 10 + 2,
  color: i % 3 === 0 ? '#00D4FF' : '#00FF41',
  dur: 4 + ((i * 19) % 60) / 10,
  delay: ((i * 23) % 40) / 10,
}));

function FloatingParticles() {
  return (
    <svg
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
      aria-hidden
    >
      {PARTICLES.map((p) => (
        <motion.circle
          key={p.id}
          cx={p.x}
          cy={p.y}
          r={p.size}
          fill={p.color}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 0.6, 0],
            scale: [0, 1, 0],
            cy: [`${parseFloat(p.y)}%`, `${parseFloat(p.y) - 8}%`, `${parseFloat(p.y)}%`],
          }}
          transition={{
            duration: p.dur,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ filter: `blur(1px) drop-shadow(0 0 4px ${p.color})` }}
        />
      ))}
    </svg>
  );
}

// -------------------------------------------------------------
// TERMINAL WIDGET
// -------------------------------------------------------------
const TERMINAL_COMMANDS = [
  { cmd: '$ cyberguard scan --target 192.168.1.0/24', delay: 0 },
  { cmd: '✓ Scanning 254 hosts...', delay: 1200, color: '#00FF41' },
  { cmd: '⚠ Threat detected: CVE-2024-3094 on host .142', delay: 2200, color: '#facc15' },
  { cmd: '$ cyberguard isolate --host 192.168.1.142', delay: 3400 },
  { cmd: '✓ Host isolated. Incident #7821 created.', delay: 4400, color: '#00FF41' },
  { cmd: '$ cyberguard report --format json > report.json', delay: 5600 },
  { cmd: '✓ Report generated. 0 active threats remaining.', delay: 6800, color: '#00D4FF' },
];

function TerminalWidget() {
  const [lines, setLines] = useState<typeof TERMINAL_COMMANDS>([]);
  const [cursor, setCursor] = useState(true);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    TERMINAL_COMMANDS.forEach((cmd, i) => {
      timers.push(
        setTimeout(() => {
          setLines((prev) => [...prev, cmd]);
        }, cmd.delay)
      );
    });
    // Blink cursor
    const blinkInterval = setInterval(() => setCursor((c) => !c), 530);
    // Restart loop
    const restart = setTimeout(() => {
      setLines([]);
    }, 10000);

    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(restart);
      clearInterval(blinkInterval);
    };
  }, [lines.length === 0 ? 0 : undefined]);

  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.6 }}
      style={{
        background: 'rgba(10,10,15,0.92)',
        border: '1px solid rgba(0,255,65,0.2)',
        borderRadius: 14,
        overflow: 'hidden',
        backdropFilter: 'blur(16px)',
        boxShadow: '0 0 40px rgba(0,255,65,0.1), 0 20px 60px rgba(0,0,0,0.5)',
        minWidth: 340,
        maxWidth: 480,
      }}
    >
      {/* Terminal header */}
      <div
        style={{
          background: 'rgba(255,255,255,0.04)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          padding: '10px 14px',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <div style={{ display: 'flex', gap: 6 }}>
          {['#ef4444', '#f97316', '#00FF41'].map((c, i) => (
            <div key={i} style={{ width: 10, height: 10, borderRadius: '50%', background: c, opacity: 0.8 }} />
          ))}
        </div>
        <span
          style={{
            color: '#8888a8',
            fontSize: '0.8125rem',
            fontFamily: "'JetBrains Mono', monospace",
            marginLeft: 8,
          }}
        >
          cyberguard-cli v3.1.0
        </span>
        <div
          style={{
            marginLeft: 'auto',
            background: 'rgba(0,255,65,0.15)',
            color: '#00FF41',
            fontSize: '0.7rem',
            fontWeight: 600,
            padding: '2px 8px',
            borderRadius: 4,
            border: '1px solid rgba(0,255,65,0.3)',
          }}
        >
          LIVE
        </div>
      </div>

      {/* Terminal body */}
      <div style={{ padding: '16px 18px', minHeight: 200 }}>
        <AnimatePresence>
          {lines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.8rem',
                lineHeight: 1.8,
                color: line.color ?? '#e8e8f0',
                wordBreak: 'break-all',
              }}
            >
              {line.cmd}
            </motion.div>
          ))}
        </AnimatePresence>
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.8rem',
            color: '#00FF41',
            opacity: cursor ? 1 : 0,
            transition: 'opacity 100ms',
          }}
        >
          ▊
        </span>
      </div>
    </motion.div>
  );
}

// -------------------------------------------------------------
// FEATURES DATA
// -------------------------------------------------------------
const FEATURES = [
  {
    icon: <Zap size={22} />,
    title: 'Real-Time Threat Detection',
    desc: 'AI-powered engine analyzes millions of signals per second to identify zero-day threats before they strike.',
    color: '#00FF41',
  },
  {
    icon: <Eye size={22} />,
    title: 'Full Visibility & XDR',
    desc: 'Unified view across endpoints, cloud workloads, identity, and network with correlated telemetry.',
    color: '#00D4FF',
  },
  {
    icon: <Lock size={22} />,
    title: 'Automated Response',
    desc: 'SOAR-powered playbooks isolate compromised systems in under 1ms — zero manual intervention required.',
    color: '#00FF41',
  },
  {
    icon: <Globe size={22} />,
    title: 'Threat Intelligence',
    desc: 'Continuously updated IOC feeds from 200+ threat actor groups and global honeypot networks.',
    color: '#00D4FF',
  },
  {
    icon: <Activity size={22} />,
    title: 'Behavioral Analytics',
    desc: 'ML-based UEBA detects anomalous behavior patterns before credentials are ever compromised.',
    color: '#00FF41',
  },
  {
    icon: <Cpu size={22} />,
    title: 'AI Risk Scoring',
    desc: 'Contextual risk scores for every asset, user, and event — prioritized so your team focuses on what matters.',
    color: '#00D4FF',
  },
];

// -------------------------------------------------------------
// MODULES DATA
// -------------------------------------------------------------
const MODULES = [
  {
    icon: <ShieldCheck size={28} />,
    title: 'Endpoint Protection',
    desc: 'Next-gen AV with behavioral blocking, exploit prevention, and ransomware rollback for every device in your fleet.',
    badge: 'Core',
    badgeColor: '#00FF41',
    features: ['Kernel-level protection', 'USB control', 'Application firewall', 'Auto-remediation'],
  },
  {
    icon: <Network size={28} />,
    title: 'Network Detection & Response',
    desc: 'Deep packet inspection with ML anomaly detection across east-west and north-south traffic at wire speed.',
    badge: 'Popular',
    badgeColor: '#00D4FF',
    features: ['Zero-trust microsegmentation', 'Encrypted traffic analysis', 'Lateral movement detection', 'DNS security'],
  },
  {
    icon: <Database size={28} />,
    title: 'Cloud Security Posture',
    desc: 'Continuous CSPM across AWS, Azure, and GCP. Misconfiguration detection, workload protection, and CIEM.',
    badge: 'Enterprise',
    badgeColor: '#f97316',
    features: ['Multi-cloud coverage', 'IaC scanning', 'Runtime protection', 'Compliance dashboards'],
  },
];

// -------------------------------------------------------------
// FAQ DATA
// -------------------------------------------------------------
const FAQS = [
  {
    q: 'How quickly can CyberGuard AI detect and respond to threats?',
    a: 'Our AI engine operates at sub-millisecond latency. Threat detection typically occurs within 200–800ms of initial activity, with automated containment actions executing in under 1ms thereafter — far faster than any human-operated SOC.',
  },
  {
    q: 'Does CyberGuard AI integrate with my existing security stack?',
    a: 'Yes. We offer 300+ pre-built integrations with SIEM platforms (Splunk, QRadar, Sentinel), ticketing systems (ServiceNow, Jira), and identity providers (Okta, Azure AD). Our REST API and Webhook framework enable custom integrations in under an hour.',
  },
  {
    q: 'What compliance frameworks does the platform support?',
    a: 'CyberGuard AI provides out-of-the-box compliance reporting for SOC 2 Type II, ISO 27001, PCI-DSS 4.0, HIPAA, NIST CSF 2.0, FedRAMP, and GDPR — with automated evidence collection and audit-ready dashboards.',
  },
  {
    q: 'How is pricing structured for enterprise deployments?',
    a: 'Enterprise pricing is based on the number of protected assets (endpoints, cloud workloads, identities). We offer monthly and annual commitments with volume discounts starting at 500+ assets. Contact our team for a custom quote.',
  },
  {
    q: 'What kind of support is included?',
    a: 'All plans include 24/7/365 SOC-as-a-Service with dedicated security analysts, a 15-minute SLA for critical incidents, a named Customer Success Manager, and unlimited access to our threat hunting team.',
  },
  {
    q: 'Can CyberGuard AI protect hybrid and air-gapped environments?',
    a: 'Absolutely. We support on-premises, hybrid cloud, and fully air-gapped deployments. Our lightweight sensor (< 1% CPU overhead) operates autonomously without cloud connectivity and syncs intelligence when connectivity is available.',
  },
];

// -------------------------------------------------------------
// SECTION WRAPPER
// -------------------------------------------------------------
function SectionHeader({
  eyebrow,
  title,
  subtitle,
  center = true,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <motion.div
      className={center ? 'text-center' : ''}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      style={{ marginBottom: 56 }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          background: 'rgba(0,255,65,0.1)',
          border: '1px solid rgba(0,255,65,0.25)',
          borderRadius: 999,
          padding: '0.3rem 0.875rem',
          marginBottom: 24,
        }}
      >
        <div
          style={{
            width: 6,
            height: 6,
            borderRadius: '50%',
            background: '#00FF41',
            boxShadow: '0 0 8px rgba(0,255,65,0.7)',
            animation: 'pulse-neon 2s ease-in-out infinite',
          }}
        />
        <span style={{ color: '#00FF41', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.06em' }}>
          {eyebrow}
        </span>
      </div>
      <h2
        style={{
          fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)',
          fontWeight: 800,
          color: '#e8e8f0',
          lineHeight: 1.2,
          letterSpacing: '-0.02em',
        }}
        dangerouslySetInnerHTML={{ __html: title }}
      />
      {subtitle && (
        <p
          style={{
            marginTop: 24,
            fontSize: '1.0625rem',
            color: '#8888a8',
            maxWidth: 600,
            margin: center ? '24px auto 0' : '24px 0 0',
            lineHeight: 1.6,
          }}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

// -------------------------------------------------------------
// MAIN PAGE
// -------------------------------------------------------------
export default function LandingPage() {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  return (
    <div style={{ background: '#0a0a0f', color: '#e8e8f0', fontFamily: "'Inter', system-ui, sans-serif", overflowX: 'hidden' }}>
      <NavBar />

      {/* 1. HERO */}
	      <section
	        id="hero"
	        style={{
          position: 'relative',
          minHeight: '100vh',
	          display: 'flex',
	          alignItems: 'center',
	          justifyContent: 'center',
	          overflow: 'hidden',
	          paddingTop: 156,
	          paddingBottom: 132,
	        }}
	      >
        {/* Background layers */}
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 80% 60% at 50% 30%, rgba(0,255,65,0.05) 0%, transparent 60%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 40% at 80% 70%, rgba(0,212,255,0.04) 0%, transparent 50%)' }} />
        <CyberGridCanvas />
        <FloatingParticles />

	      <Container className="relative z-10">
	        <div className="lg:grid lg:grid-cols-2 lg:gap-20 lg:items-center">
            {/* Hero text */}
            <div className="text-center lg:text-left mx-auto lg:mx-0" style={{ maxWidth: 600 }}>
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: -16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex"
                style={{
                  alignItems: 'center',
                  gap: '0.5rem',
                  background: 'rgba(0,212,255,0.1)',
                  border: '1px solid rgba(0,212,255,0.3)',
                  borderRadius: 999,
                  padding: '0.35rem 1rem',
                  marginBottom: '1.5rem',
	                }}
	              >
                <Radio size={12} color="#00D4FF" style={{ animation: 'pulse-neon 1.5s ease-in-out infinite' }} />
                <span style={{ color: '#00D4FF', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.04em' }}>
                  AI-POWERED CYBER DEFENSE · LIVE
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                style={{
                  fontSize: 'clamp(2.4rem, 5vw, 4rem)',
                  fontWeight: 900,
                  lineHeight: 1.1,
                  letterSpacing: '-0.03em',
                  marginBottom: '1.5rem',
	                }}
              >
                Stop Breaches{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #00FF41, #00D4FF)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    display: 'inline',
                  }}
                >
                  Before They Start
                </span>{' '}
                with AI Precision
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                style={{
                  fontSize: '1.125rem',
                  color: '#8888a8',
                  lineHeight: 1.7,
                  marginBottom: '1.5rem',
	                }}
              >
                CyberGuard AI delivers enterprise-grade threat detection, automated response, and unified visibility
                across your entire attack surface — all in a single, AI-native platform.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex justify-center lg:justify-start"
                style={{ gap: '1.25rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}
              >
                <Link
                  href="/dashboard"
                  id="hero-cta-primary"
                  style={{
                    background: 'linear-gradient(135deg, #00FF41, #00cc34)',
                    color: '#0a0a0f',
                    fontWeight: 700,
                    fontSize: '0.9375rem',
                    padding: '0.75rem 1.5rem',
                    borderRadius: 12,
                    textDecoration: 'none',
                    boxShadow: '0 0 30px rgba(0,255,65,0.35)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    transition: 'all 200ms',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 0 50px rgba(0,255,65,0.55)';
                    (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 0 30px rgba(0,255,65,0.35)';
                    (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
                  }}
                >
                  <Shield size={16} strokeWidth={2.5} />
                  Launch Platform
                </Link>
                <a
                  href="#how-it-works"
                  id="hero-cta-secondary"
                  style={{
                    background: 'rgba(255,255,255,0.06)',
                    color: '#e8e8f0',
                    fontWeight: 600,
                    fontSize: '0.9375rem',
                    padding: '0.75rem 1.5rem',
                    borderRadius: 12,
                    textDecoration: 'none',
                    border: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    transition: 'all 200ms',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(0,212,255,0.35)';
                    (e.currentTarget as HTMLAnchorElement).style.color = '#00D4FF';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.1)';
                    (e.currentTarget as HTMLAnchorElement).style.color = '#e8e8f0';
                  }}
                >
                  <Eye size={16} />
                  Watch Demo
                </a>
              </motion.div>

              {/* Trust badges */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex justify-center lg:justify-start"
	                style={{ alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}
              >
                {[
                  { icon: <CheckCircle size={14} />, text: 'SOC 2 Type II' },
                  { icon: <CheckCircle size={14} />, text: 'ISO 27001' },
                  { icon: <CheckCircle size={14} />, text: 'FedRAMP Ready' },
                ].map((b) => (
                  <div
                    key={b.text}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.375rem',
                      color: '#8888a8',
                      fontSize: '0.8125rem',
                      fontWeight: 500,
                    }}
                  >
                    <span style={{ color: '#00FF41' }}>{b.icon}</span>
                    {b.text}
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Terminal */}
            <div className="hidden lg:flex justify-end">
              <TerminalWidget />
            </div>
          </div>
        </Container>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2"
          style={{ transform: 'translateX(-50%)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 4,
              color: '#8888a8',
              fontSize: '0.75rem',
              fontWeight: 500,
            }}
          >
            <span>Scroll</span>
            <ChevronDown size={16} />
          </div>
        </motion.div>
      </section>

      {/* 2. STATS */}
	      <section id="stats" style={{ background: 'rgba(17,17,24,0.6)' }} className="landing-section">
        <Container>
          <div
            style={{
              display: 'grid',
	              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
	              gap: '1px',
	              background: 'rgba(255,255,255,0.06)',
	              borderRadius: 16,
              overflow: 'hidden',
              border: '1px solid rgba(255,255,255,0.06)',
            }}
          >
          {[
            { value: 50000, suffix: '+', label: 'Threats Blocked', sublabel: 'Daily across all customers', decimals: 0, prefix: '' },
            { value: 99.9, suffix: '%', label: 'Detection Rate', sublabel: 'Industry-leading accuracy', decimals: 1, prefix: '' },
            { value: 1, suffix: 'ms', label: 'Response Time', sublabel: 'Sub-millisecond containment', decimals: 0, prefix: '<' },
            { value: 10000, suffix: '+', label: 'Assets Protected', sublabel: 'Endpoints, cloud & identity', decimals: 0, prefix: '' },
          ].map((stat, i) => (
            <div
              key={i}
	              style={{
	                background: '#0a0a0f',
	                position: 'relative',
	                overflow: 'hidden',
	                minHeight: 220,
	              }}
	            >
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 2,
                  background: i % 2 === 0 ? 'linear-gradient(90deg, #00FF41, #00cc34)' : 'linear-gradient(90deg, #00D4FF, #009ab8)',
                }}
              />
              <AnimatedStat {...stat} />
            </div>
          ))}
          </div>
        </Container>
      </section>

      {/* -- 3. FEATURES ------------------------------------------ */}
	      <section id="features" className="landing-section">
        <Container>
          <SectionHeader
            eyebrow="PLATFORM CAPABILITIES"
            title="Everything You Need to<br/><span style='background:linear-gradient(135deg,#00FF41,#00D4FF);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;'>Defend Your Enterprise</span>"
            subtitle="One unified platform. Six core capabilities. Zero blind spots."
          />

          <div
	            style={{
	              display: 'grid',
	              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
	              gap: '2rem',
	              alignItems: 'stretch',
	            }}
	          >
            {FEATURES.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                style={{
                  background: 'rgba(17,17,24,0.8)',
                  border: '1px solid rgba(255,255,255,0.07)',
	                  borderRadius: 16,
	                  padding: '2.25rem',
	                  cursor: 'default',
	                  position: 'relative',
	                  overflow: 'hidden',
                  transition: 'border-color 200ms, box-shadow 200ms',
                  display: 'flex',
                  flexDirection: 'column',
	                  height: '100%',
	                  minHeight: 300,
	                }}
	              >
                {/* Top glow line */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: '20%',
                    right: '20%',
                    height: 1,
                    background: `linear-gradient(90deg, transparent, ${f.color}44, transparent)`,
                  }}
                />

                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: `${f.color}15`,
                    border: `1px solid ${f.color}30`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: f.color,
	                    marginBottom: '1.5rem',
                    boxShadow: `0 0 12px ${f.color}20`,
                  }}
                >
                  {f.icon}
                </div>

                <h3
                  style={{
                    fontSize: '1.0625rem',
                    fontWeight: 700,
                    color: '#e8e8f0',
	                    marginBottom: '0.875rem',
                    letterSpacing: '-0.01em',
                  }}
                >
                  {f.title}
                </h3>
                <p style={{ fontSize: '0.875rem', color: '#8888a8', lineHeight: 1.65, flex: 1 }}>{f.desc}</p>

                <div
                  className="learn-more-link"
                  style={{
                    marginTop: 'auto',
                    paddingTop: '2rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.375rem',
                    color: f.color,
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                  }}
                >
                  Learn more <ChevronRight size={14} />
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* -- 4. WHY CYBERGUARD ------------------------------------ */}
	      <section
	        id="why"
	        className="landing-section"
	        style={{
          background: 'rgba(17,17,24,0.5)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            right: -200,
            top: '50%',
            transform: 'translateY(-50%)',
            width: 600,
            height: 600,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0,255,65,0.04) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        <Container>
          <div className="lg:grid lg:grid-cols-2 lg:gap-20 lg:items-center">
            {/* Animated Shield Visual */}
            <motion.div
              className="hidden lg:flex justify-center"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div style={{ position: 'relative', width: 380, height: 420 }}>
                {/* Outer rings */}
                {[1, 0.7, 0.45].map((scale, i) => (
                  <motion.div
                    key={i}
                    style={{
                      position: 'absolute',
                      inset: `${i * 40}px`,
                      borderRadius: '50%',
                      border: `1px solid rgba(0,255,65,${0.08 + i * 0.04})`,
                    }}
                    animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
                    transition={{ duration: 20 - i * 5, repeat: Infinity, ease: 'linear' }}
                  />
                ))}

                {/* Shield icon center */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <motion.div
                    animate={{ scale: [1, 1.04, 1] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    style={{
                      width: 160,
                      height: 160,
                      borderRadius: '50%',
                      background: 'radial-gradient(circle, rgba(0,255,65,0.15) 0%, rgba(0,255,65,0.04) 60%, transparent 80%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 0 60px rgba(0,255,65,0.2)',
                    }}
                  >
                    <ShieldCheck size={80} color="#00FF41" style={{ filter: 'drop-shadow(0 0 20px rgba(0,255,65,0.6))' }} />
                  </motion.div>
                </div>

                {/* Floating metric badges */}
                {[
                  { label: '0 Breaches', val: 'Protected', top: '10%', left: '60%', color: '#00FF41' },
                  { label: '200ms', val: 'MTTD', top: '70%', left: '0%', color: '#00D4FF' },
                  { label: '99.9%', val: 'Uptime', top: '80%', left: '62%', color: '#00FF41' },
                ].map((badge, i) => (
                  <motion.div
                    key={i}
                    style={{
                      position: 'absolute',
                      top: badge.top,
                      left: badge.left,
                      background: 'rgba(17,17,24,0.9)',
                      border: `1px solid ${badge.color}30`,
                      borderRadius: 10,
                      padding: '0.5rem 0.875rem',
                      backdropFilter: 'blur(8px)',
                    }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.15 }}
                    animate={{ y: [0, -4, 0] }}
                  >
                    <div style={{ fontSize: '1rem', fontWeight: 800, color: badge.color }}>{badge.label}</div>
                    <div style={{ fontSize: '0.7rem', color: '#8888a8', fontWeight: 500 }}>{badge.val}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Text content */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <SectionHeader
                eyebrow="WHY CYBERGUARD"
                title="Built for the<br/><span style='background:linear-gradient(135deg,#00FF41,#00D4FF);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;'>Modern Threat Landscape</span>"
                center={false}
              />

	              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {[
                  {
                    icon: <Zap size={18} />,
                    title: 'AI-First Architecture',
                    desc: 'Built on large-scale ML models trained on 10+ years of threat intelligence data — not bolted-on AI.',
                  },
                  {
                    icon: <Globe size={18} />,
                    title: 'Attacker-Perspective Thinking',
                    desc: 'We model adversary behavior using MITRE ATT&CK, so we detect TTPs, not just known signatures.',
                  },
                  {
                    icon: <TrendingUp size={18} />,
                    title: '70% Faster Incident Resolution',
                    desc: 'Automated investigation graphs reduce mean-time-to-respond by 70% compared to legacy SIEM/SOAR stacks.',
                  },
                  {
                    icon: <Users size={18} />,
                    title: 'Trusted by 10,000+ Security Teams',
                    desc: 'From Fortune 500 enterprises to critical infrastructure operators across 65 countries.',
                  },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    style={{
                      display: 'flex',
	                      gap: '1.25rem',
	                      padding: '1.5rem',
	                      background: 'rgba(17,17,24,0.6)',
	                      border: '1px solid rgba(255,255,255,0.06)',
	                      borderRadius: 16,
	                      minHeight: 124,
	                    }}
                  >
                    <div
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: 10,
                        background: 'rgba(0,255,65,0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#00FF41',
                        flexShrink: 0,
                      }}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.9375rem', color: '#e8e8f0', marginBottom: '0.25rem' }}>
                        {item.title}
                      </div>
                      <div style={{ fontSize: '0.875rem', color: '#8888a8', lineHeight: 1.6 }}>{item.desc}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* -- 5. HOW IT WORKS -------------------------------------- */}
	      <section id="how-it-works" className="landing-section">
        <Container>
          <SectionHeader
            eyebrow="HOW IT WORKS"
            title="From Deployment to<br/><span style='background:linear-gradient(135deg,#00FF41,#00D4FF);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;'>Full Protection in Minutes</span>"
            subtitle="Our streamlined onboarding gets you from zero to protected in under 15 minutes."
          />

          <div
	            style={{
	              display: 'grid',
	              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
	              gap: '2rem',
	              position: 'relative',
	              alignItems: 'stretch',
	            }}
	          >
            {/* Connector line (desktop) */}
            <div
              className="hidden lg:block"
              style={{
                position: 'absolute',
                top: 48,
                left: '12.5%',
                right: '12.5%',
                height: 1,
                background: 'linear-gradient(90deg, #00FF41, #00D4FF, #00FF41, #00D4FF)',
                opacity: 0.12,
              }}
            />

            {[
              {
                step: '01',
                icon: <Server size={24} />,
                title: 'Deploy Sensor',
                desc: 'Single lightweight agent install across endpoints, cloud workloads, or containers. No reboots required.',
              },
              {
                step: '02',
                icon: <Wifi size={24} />,
                title: 'Connect & Discover',
                desc: 'Automatic asset discovery maps your entire attack surface in real time — on-prem and cloud.',
              },
              {
                step: '03',
                icon: <Activity size={24} />,
                title: 'Detect & Analyze',
                desc: 'AI models immediately baseline normal behavior and flag anomalies with full context and attribution.',
              },
              {
                step: '04',
                icon: <Zap size={24} />,
                title: 'Respond & Resolve',
                desc: 'Automated playbooks contain threats in milliseconds. One-click investigation and remediation from the dashboard.',
              },
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                style={{
                  background: 'rgba(17,17,24,0.8)',
                  border: '1px solid rgba(255,255,255,0.07)',
	                  borderRadius: 16,
	                  padding: '2.25rem',
                  position: 'relative',
                  minHeight: 320,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {/* Step number */}
                <div
                  style={{
                    fontSize: '3.25rem',
                    fontWeight: 900,
                    color: 'rgba(0,255,65,0.16)',
                    lineHeight: 1,
                    marginBottom: '1.25rem',
                    fontFamily: "'JetBrains Mono', monospace",
                  }}
                >
                  {step.step}
                </div>

                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 14,
                    background: i % 2 === 0 ? 'rgba(0,255,65,0.12)' : 'rgba(0,212,255,0.12)',
                    border: `1px solid ${i % 2 === 0 ? 'rgba(0,255,65,0.25)' : 'rgba(0,212,255,0.25)'}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: i % 2 === 0 ? '#00FF41' : '#00D4FF',
                    marginBottom: '1.5rem',
                  }}
                >
                  {step.icon}
                </div>

                <h3
                  style={{
                    fontSize: '1.0625rem',
                    fontWeight: 700,
                    color: '#e8e8f0',
                    marginBottom: '0.875rem',
                    letterSpacing: '-0.01em',
                  }}
                >
                  {step.title}
                </h3>
                <p style={{ fontSize: '0.875rem', color: '#8888a8', lineHeight: 1.65 }}>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* -- 6. SECURITY MODULES ---------------------------------- */}
	      <section
	        id="modules"
	        className="landing-section"
	        style={{
	          background: 'rgba(17,17,24,0.5)',
	        }}
	      >
        <Container>
          <SectionHeader
            eyebrow="SECURITY MODULES"
            title="Purpose-Built for Every<br/><span style='background:linear-gradient(135deg,#00FF41,#00D4FF);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;'>Layer of Your Stack</span>"
            subtitle="Mix and match modules to build your perfect security posture."
          />

          <div
	            style={{
	              display: 'grid',
	              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
	              gap: '2rem',
	              alignItems: 'stretch',
	            }}
	          >
            {MODULES.map((mod, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.12 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                style={{
                  background: 'rgba(10,10,15,0.9)',
                  border: `1px solid ${mod.badgeColor}22`,
	                  borderRadius: 16,
	                  padding: '2.25rem',
	                  position: 'relative',
	                  overflow: 'hidden',
	                  boxShadow: `0 0 30px ${mod.badgeColor}08`,
	                  cursor: 'default',
	                  minHeight: 390,
	                  height: '100%',
	                  display: 'flex',
	                  flexDirection: 'column',
	                }}
	              >
                {/* Glow top */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 3,
                    background: `linear-gradient(90deg, transparent, ${mod.badgeColor}, transparent)`,
                  }}
                />

                {/* Badge */}
                <div
                  style={{
                    position: 'absolute',
                    top: 18,
                    right: 18,
                    background: `${mod.badgeColor}18`,
                    color: mod.badgeColor,
                    border: `1px solid ${mod.badgeColor}35`,
                    borderRadius: 999,
                    padding: '0.2rem 0.7rem',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    letterSpacing: '0.05em',
                  }}
                >
                  {mod.badge}
                </div>

                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 16,
                    background: `${mod.badgeColor}12`,
                    border: `1px solid ${mod.badgeColor}28`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: mod.badgeColor,
	                    marginBottom: '1.5rem',
                    boxShadow: `0 0 20px ${mod.badgeColor}18`,
                  }}
                >
                  {mod.icon}
                </div>

                <h3
                  style={{
                    fontSize: '1.125rem',
                    fontWeight: 700,
                    color: '#e8e8f0',
	                    marginBottom: '0.875rem',
                    letterSpacing: '-0.015em',
                  }}
                >
                  {mod.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.875rem',
                    color: '#8888a8',
                    lineHeight: 1.65,
	                    marginBottom: '1.75rem',
	                  }}
                >
                  {mod.desc}
                </p>

	                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {mod.features.map((feat, j) => (
                    <div
                      key={j}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        fontSize: '0.8125rem',
                        color: '#8888a8',
                      }}
                    >
                      <CheckCircle size={13} color={mod.badgeColor} />
                      {feat}
                    </div>
                  ))}
                </div>

                <div
                  style={{
	                    marginTop: 'auto',
	                    paddingTop: '2rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.375rem',
                    color: mod.badgeColor,
                    fontSize: '0.875rem',
                    fontWeight: 700,
                  }}
                >
                  Explore module <ArrowRight size={15} />
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* -- 7. FAQ ----------------------------------------------- */}
	      <section id="faq" className="landing-section">
        <Container>
          <div style={{ maxWidth: 840, marginInline: 'auto' }}>
            <SectionHeader
              eyebrow="FAQ"
              title="Common Questions,<br/><span style='background:linear-gradient(135deg,#00FF41,#00D4FF);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;'>Answered Directly</span>"
              subtitle="Everything you need to know before getting started."
            />

	          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
	            {FAQS.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                style={{
                  background: 'rgba(17,17,24,0.8)',
                  border: `1px solid ${faqOpen === i ? 'rgba(0,255,65,0.2)' : 'rgba(255,255,255,0.07)'}`,
                  borderRadius: 14,
                  overflow: 'hidden',
                  transition: 'border-color 200ms',
                }}
              >
                <button
                  id={`faq-toggle-${i}`}
                  onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '1.25rem 1.5rem',
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    gap: '1rem',
                    textAlign: 'left',
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.9375rem',
                      fontWeight: 600,
                      color: faqOpen === i ? '#00FF41' : '#e8e8f0',
                      transition: 'color 200ms',
                    }}
                  >
                    {faq.q}
                  </span>
                  <motion.div
                    animate={{ rotate: faqOpen === i ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    style={{ flexShrink: 0 }}
                  >
                    <ChevronDown size={18} color={faqOpen === i ? '#00FF41' : '#8888a8'} />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {faqOpen === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                    >
                      <div
                        style={{
                          padding: '0 1.5rem 1.25rem',
                          fontSize: '0.9rem',
                          color: '#8888a8',
                          lineHeight: 1.7,
                          borderTop: '1px solid rgba(255,255,255,0.06)',
                          paddingTop: '1rem',
                        }}
                      >
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
	            ))}
	          </div>
	          </div>
	        </Container>
	      </section>

      {/* -- CTA BANNER ------------------------------------------- */}
	      <section
	        className="landing-section"
	        style={{
	          position: 'relative',
          overflow: 'hidden',
          background: 'rgba(17,17,24,0.5)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse 70% 80% at 50% 50%, rgba(0,255,65,0.06) 0%, transparent 65%)',
          }}
        />
        <Container>
          <motion.div
            className="text-center relative z-10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                marginBottom: '1.5rem',
                color: '#8888a8',
                fontSize: '0.875rem',
              }}
            >
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} size={14} color="#facc15" fill="#facc15" />
              ))}
              <span style={{ marginLeft: 4 }}>Rated #1 by G2 · 4.9/5 from 3,200+ reviews</span>
            </div>
            <h2
              style={{
                fontSize: 'clamp(1.75rem, 4vw, 3rem)',
                fontWeight: 900,
                letterSpacing: '-0.025em',
                marginBottom: '1.25rem',
                lineHeight: 1.2,
              }}
            >
              Ready to{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #00FF41, #00D4FF)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Eliminate Cyber Risk?
              </span>
            </h2>
	            <p style={{ fontSize: '1.0625rem', color: '#8888a8', marginBottom: '2.75rem', lineHeight: 1.6, maxWidth: '42rem', margin: '0 auto 2.75rem' }}>
	              Join 10,000+ security teams protecting their organizations with CyberGuard AI.
	            </p>
	            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
	              <Link
	                href="/dashboard"
	                id="bottom-cta-secondary"
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  color: '#e8e8f0',
                  fontWeight: 600,
                  fontSize: '1rem',
                  padding: '0.875rem 2rem',
                  borderRadius: 12,
                  textDecoration: 'none',
                  border: '1px solid rgba(255,255,255,0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  transition: 'all 200ms',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(0,212,255,0.35)';
                  (e.currentTarget as HTMLAnchorElement).style.color = '#00D4FF';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.12)';
                  (e.currentTarget as HTMLAnchorElement).style.color = '#e8e8f0';
                }}
              >
                <Eye size={16} />
                View Documentation
              </Link>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* -- 8. FOOTER -------------------------------------------- */}
	      <footer
	        style={{
	          background: '#0a0a0f',
	          borderTop: '1px solid rgba(255,255,255,0.06)',
	        }}
	        className="landing-section"
	      >
	        <Container>
	          <div
	            className="landing-footer-grid"
            style={{
              display: 'grid',
              gap: '4rem',
              marginBottom: '4rem',
              textAlign: 'left',
              alignItems: 'start',
            }}
          >
            {/* Brand */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: '0.625rem', marginBottom: '1.25rem' }}>
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 9,
                    background: 'linear-gradient(135deg, #00FF41, #00cc34)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 0 14px rgba(0,255,65,0.35)',
                  }}
                >
                  <Shield size={16} color="#0a0a0f" strokeWidth={2.5} />
                </div>
                <span style={{ fontWeight: 800, color: '#e8e8f0', fontSize: '1rem' }}>
                  CyberGuard<span style={{ color: '#00FF41' }}> AI</span>
                </span>
              </div>
              <p style={{ fontSize: '0.875rem', color: '#8888a8', lineHeight: 1.65, maxWidth: 260 }}>
                Enterprise AI-native cyber defense platform. Trusted by 10,000+ security teams worldwide.
              </p>
              {/* Social links */}
              <div style={{ display: 'flex', justifyContent: 'flex-start', gap: '0.75rem', marginTop: '1.5rem' }}>
                {['X', 'LI', 'GH', 'YT'].map((s) => (
                  <a
                    key={s}
                    href="#"
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 9,
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#8888a8',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      textDecoration: 'none',
                      transition: 'all 200ms',
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.color = '#00FF41';
                      (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(0,255,65,0.3)';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.color = '#8888a8';
                      (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.08)';
                    }}
                  >
                    {s}
                  </a>
                ))}
              </div>
            </div>

            {/* Link columns */}
            {[
              {
                title: 'Platform',
                links: ['Endpoint Security', 'Network Detection', 'Cloud Security', 'Identity Protection', 'Threat Intelligence'],
              },
              {
                title: 'Solutions',
                links: ['Enterprise', 'Mid-Market', 'Government', 'Healthcare', 'Financial Services'],
              },
              {
                title: 'Resources',
                links: ['Documentation', 'API Reference', 'Blog', 'Research Reports', 'Community'],
              },
              {
                title: 'Company',
                links: ['About Us', 'Careers', 'Press', 'Partners', 'Contact'],
              },
	            ].map((col) => (
	              <div key={col.title} style={{ minWidth: 0 }}>
                <div
                  style={{
                    fontSize: '0.8125rem',
                    fontWeight: 700,
                    color: '#e8e8f0',
                    letterSpacing: '0.06em',
                    marginBottom: '1rem',
                    textTransform: 'uppercase',
                  }}
                >
                  {col.title}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', alignItems: 'flex-start' }}>
                  {col.links.map((link) => (
                    <a
                      key={link}
                      href="#"
                      style={{
                        color: '#8888a8',
                        fontSize: '0.875rem',
                        textDecoration: 'none',
                        transition: 'color 150ms',
                      }}
                      onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = '#00FF41')}
                      onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = '#8888a8')}
                    >
                      {link}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div
            style={{
	              borderTop: '1px solid rgba(255,255,255,0.06)',
	              paddingTop: '2rem',
	              display: 'flex',
	              alignItems: 'center',
	              justifyContent: 'center',
	              flexWrap: 'wrap',
	              gap: '1.5rem',
	              textAlign: 'center',
	            }}
	          >
            <p style={{ fontSize: '0.8125rem', color: '#8888a8' }}>
              © 2026 CyberGuard AI, Inc. All rights reserved.
            </p>
	            <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
               {['Privacy Policy', 'Terms of Service', 'Cookie Settings', 'Security'].map((link) => (
                <a
                  key={link}
                  href="#"
                  style={{
                    color: '#8888a8',
                    fontSize: '0.8125rem',
                    textDecoration: 'none',
                    transition: 'color 150ms',
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = '#e8e8f0')}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = '#8888a8')}
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </Container>
      </footer>
    </div>
  );
}
