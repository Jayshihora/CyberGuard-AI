"use client";

/**
 * TopNav — Enterprise top navigation bar.
 * Features: persistent search with Cmd+K hint, system status pill,
 * notifications dropdown (4 items), user dropdown with menu.
 */
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  Bell,
  Search,
  ChevronRight,
  Shield,
  AlertTriangle,
  CheckCircle,
  Info,
  Zap,
  User,
  Settings,
  BookOpen,
  LogOut,
  ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils";

// ── Mock Notifications ─────────────────────────────────────
const NOTIFICATIONS = [
  {
    id: "1",
    title: "Critical: C2 Traffic Detected",
    desc: "Outbound traffic on port 4444 from 192.168.1.105",
    type: "critical" as const,
    time: "2m ago",
    read: false,
  },
  {
    id: "2",
    title: "High Severity: SSH Brute Force",
    desc: "203.0.113.42 — 847 failed attempts detected",
    type: "high" as const,
    time: "11m ago",
    read: false,
  },
  {
    id: "3",
    title: "Scan Complete",
    desc: "Network scan of 192.168.1.0/24 finished — 2847 hosts",
    type: "success" as const,
    time: "34m ago",
    read: false,
  },
  {
    id: "4",
    title: "CVE-2024-3400 Published",
    desc: "CVSS 10.0 — PAN-OS GlobalProtect RCE, patch immediately",
    type: "info" as const,
    time: "1h ago",
    read: true,
  },
];

// ── Page Labels ─────────────────────────────────────────────
const PAGE_LABELS: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/network-scanner": "Network Scanner",
  "/website-scanner": "Website Scanner",
  "/ai-assistant": "AI Assistant",
  "/reports": "Reports",
  "/settings": "Settings",
};

// ── Notif severity icon ──────────────────────────────────────
function NotifIcon({ type }: { type: "critical" | "high" | "success" | "info" }) {
  if (type === "critical")
    return (
      <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border border-red-500/25 bg-red-500/15">
        <AlertTriangle size={13} className="text-red-400" />
      </div>
    );
  if (type === "high")
    return (
      <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border border-orange-400/25 bg-orange-400/15">
        <Zap size={13} className="text-orange-400" />
      </div>
    );
  if (type === "success")
    return (
      <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border border-neon-green/20 bg-neon-green/10">
        <CheckCircle size={13} className="text-neon-green" />
      </div>
    );
  return (
    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border border-cyan/20 bg-cyan/10">
      <Info size={13} className="text-cyan" />
    </div>
  );
}

// ── TopNav Props ─────────────────────────────────────────────
interface TopNavProps {
  onMenuToggle: () => void;
}

export function TopNav({ onMenuToggle }: TopNavProps) {
  const pathname = usePathname();
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isUserOpen, setIsUserOpen] = useState(false);
  const [notifications, setNotifications] = useState(NOTIFICATIONS);

  const notifRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);

  const pageLabel = PAGE_LABELS[pathname] ?? "Overview";
  const unreadCount = notifications.filter((n) => !n.read).length;

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setIsNotifOpen(false);
      }
      if (userRef.current && !userRef.current.contains(e.target as Node)) {
        setIsUserOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const markAllRead = () =>
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));

  const dropdownVariants = {
    hidden: { opacity: 0, y: -8, scale: 0.96 },
    visible: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -8, scale: 0.96 },
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center gap-2 border-b border-white/[0.06] bg-bg-surface/90 px-4 backdrop-blur-xl md:gap-4 md:px-6">
      {/* Mobile hamburger */}
      <button
        onClick={onMenuToggle}
        className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl text-white/55 transition-colors hover:bg-white/5 hover:text-white md:hidden"
        aria-label="Open navigation menu"
      >
        <Menu size={18} />
      </button>

      {/* Breadcrumb */}
      <div className="hidden min-w-0 items-center gap-2 md:flex">
        <Shield size={14} className="text-neon-green flex-shrink-0" />
        <ChevronRight size={12} className="text-white/20 flex-shrink-0" />
        <span className="text-sm font-semibold text-white truncate">
          {pageLabel}
        </span>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Search Bar — desktop persistent */}
      <div className="group hidden h-10 items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.04] px-3 transition-all duration-200 hover:border-white/15 focus-within:border-neon-green/35 focus-within:bg-white/[0.055] focus-within:shadow-[0_0_0_3px_rgba(0,255,65,0.06)] md:flex md:w-72 xl:w-96">
        <Search size={15} className="flex-shrink-0 text-white/35 group-focus-within:text-neon-green" />
        <input
          placeholder="Search threats, assets, CVEs..."
          className="h-full w-full bg-transparent text-sm text-white outline-none placeholder:text-white/30"
          aria-label="Search threats, assets, and CVEs"
        />
        <kbd className="hidden flex-shrink-0 items-center gap-0.5 rounded border border-white/10 bg-white/8 px-1.5 py-0.5 font-mono text-[10px] text-white/35 lg:flex">
          ⌘K
        </kbd>
      </div>

      {/* Mobile search icon */}
      <button
        className="flex h-10 w-10 items-center justify-center rounded-xl text-white/45 transition-colors hover:bg-white/5 hover:text-white md:hidden"
        aria-label="Open search"
      >
        <Search size={16} />
      </button>

      {/* Protected status pill */}
      <div className="hidden h-9 items-center gap-2 rounded-full border border-neon-green/15 bg-neon-green/5 px-3 sm:flex">
        <div className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon-green/50" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-neon-green shadow-[0_0_6px_rgba(0,255,65,0.8)]" />
        </div>
        <span className="text-[11px] font-semibold leading-none text-neon-green">
          Protected
        </span>
      </div>

      {/* ── Notifications ──────────────────────────── */}
      <div className="relative" ref={notifRef}>
        <button
          id="notifications-btn"
          onClick={() => {
            setIsNotifOpen((v) => !v);
            setIsUserOpen(false);
          }}
          className={cn(
            "relative flex h-10 w-10 items-center justify-center rounded-xl text-white/45 transition-colors hover:bg-white/5 hover:text-white",
            isNotifOpen && "bg-white/[0.07] text-white"
          )}
          aria-label="Toggle notifications"
          aria-expanded={isNotifOpen}
        >
          <Bell size={16} />
          {unreadCount > 0 && (
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 shadow-[0_0_6px_rgba(239,68,68,0.9)]" />
          )}
        </button>

        <AnimatePresence>
          {isNotifOpen && (
            <motion.div
              variants={dropdownVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.15 }}
              className="absolute right-0 top-12 z-50 w-[calc(100vw-2rem)] max-w-[380px] overflow-hidden rounded-2xl border border-white/10 bg-[#13131e] shadow-[0_24px_64px_rgba(0,0,0,0.6)]"
            >
              {/* Header */}
              <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-white">
                    Notifications
                  </span>
                  {unreadCount > 0 && (
                    <span className="px-2 py-0.5 text-[10px] font-bold bg-red-500/15 text-red-400 border border-red-500/25 rounded-full">
                      {unreadCount} new
                    </span>
                  )}
                </div>
                <button
                  onClick={markAllRead}
                  className="flex-shrink-0 text-[11px] font-semibold text-neon-green transition-colors hover:text-neon-green/70"
                >
                  Mark all read
                </button>
              </div>

              {/* List */}
              <div className="max-h-80 divide-y divide-white/[0.04] overflow-y-auto">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className={cn(
                      "flex gap-3 px-4 py-3.5 transition-colors hover:bg-white/[0.04]",
                      !n.read && "bg-white/[0.025]"
                    )}
                  >
                    <NotifIcon type={n.type} />
                    <div className="min-w-0 flex-1">
                      <p
                        className={cn(
                          "text-xs font-semibold leading-snug",
                          n.read ? "text-white/55" : "text-white"
                        )}
                      >
                        {n.title}
                      </p>
                      <p className="mt-1 truncate text-[11px] text-white/35">
                        {n.desc}
                      </p>
                    </div>
                    <span className="mt-0.5 flex-shrink-0 text-[10px] text-white/25">
                      {n.time}
                    </span>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="px-4 py-2.5 border-t border-white/[0.06]">
                <button className="text-xs font-semibold text-neon-green hover:text-neon-green/70 transition-colors w-full text-center">
                  View all notifications
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── User Dropdown ───────────────────────────── */}
      <div className="relative border-l border-white/[0.06] pl-2" ref={userRef}>
        <button
          id="user-menu-btn"
          onClick={() => {
            setIsUserOpen((v) => !v);
            setIsNotifOpen(false);
          }}
          className={cn(
            "group flex h-10 items-center gap-2.5 rounded-xl py-1 pl-1.5 pr-2 transition-colors hover:bg-white/5",
            isUserOpen && "bg-white/[0.07]"
          )}
          aria-label="User menu"
          aria-expanded={isUserOpen}
        >
          <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-neon-green/25 bg-gradient-to-br from-neon-green/35 to-cyan/25 shadow-[0_0_12px_rgba(0,255,65,0.12)]">
            <span className="text-xs font-bold text-neon-green">JD</span>
          </div>
          <div className="hidden text-left sm:block">
            <p className="text-xs font-semibold text-white leading-tight">
              John Doe
            </p>
            <p className="text-[10px] text-white/40 leading-tight">
              Security Analyst
            </p>
          </div>
          <ChevronDown
            size={13}
            className={cn(
              "hidden sm:block text-white/25 transition-transform duration-200",
              isUserOpen && "rotate-180"
            )}
          />
        </button>

        <AnimatePresence>
          {isUserOpen && (
            <motion.div
              variants={dropdownVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.15 }}
              className="absolute right-0 top-12 z-50 w-64 overflow-hidden rounded-2xl border border-white/10 bg-[#13131e] shadow-[0_24px_64px_rgba(0,0,0,0.6)]"
            >
              {/* User info header */}
              <div className="flex items-center gap-3 border-b border-white/[0.06] px-4 py-3.5">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-neon-green/25 bg-gradient-to-br from-neon-green/35 to-cyan/25">
                  <span className="text-sm font-bold text-neon-green">JD</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-white">John Doe</p>
                  <p className="text-[11px] text-white/40">
                    Security Analyst
                  </p>
                  <div className="mt-2 flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-neon-green shadow-[0_0_6px_rgba(0,255,65,0.8)]" />
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-neon-green/80">
                      Active session
                    </span>
                  </div>
                </div>
              </div>

              {/* Menu items */}
              <div className="p-2">
                {[
                  { icon: User, label: "Profile", id: "user-profile" },
                  { icon: Settings, label: "Settings", id: "user-settings" },
                  {
                    icon: BookOpen,
                    label: "Documentation",
                    id: "user-docs",
                  },
                ].map((item) => (
                  <button
                    key={item.id}
                    id={item.id}
                    className="flex min-h-10 w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/65 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    <item.icon size={15} className="flex-shrink-0" />
                    {item.label}
                  </button>
                ))}

                {/* Divider */}
                <div className="my-1.5 border-t border-white/[0.06]" />

                <button
                  id="user-signout"
                  className="flex min-h-10 w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-red-400/75 transition-colors hover:bg-red-500/5 hover:text-red-400"
                >
                  <LogOut size={15} className="flex-shrink-0" />
                  Sign Out
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
