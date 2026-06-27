"use client";

/**
 * TopNav — Top navigation bar component.
 * Displays breadcrumb path, notifications, search, and user info.
 */
import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  Bell,
  Search,
  ChevronRight,
  Shield,
  AlertTriangle,
  Info,
  Check,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

// ── Mock Notifications ─────────────────────────────────────
const MOCK_NOTIFICATIONS = [
  {
    id: "1",
    title: "Critical Alert Detected",
    description: "Unusual outbound traffic on port 4444",
    type: "critical" as const,
    time: "2m ago",
    isRead: false,
  },
  {
    id: "2",
    title: "Scan Completed",
    description: "Network scan of 192.168.1.0/24 finished",
    type: "success" as const,
    time: "15m ago",
    isRead: false,
  },
  {
    id: "3",
    title: "New Report Generated",
    description: "Weekly security summary is ready",
    type: "info" as const,
    time: "1h ago",
    isRead: true,
  },
];

// ── Page Label Map ──────────────────────────────────────────
const PAGE_LABELS: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/network-scanner": "Network Scanner",
  "/website-scanner": "Website Scanner",
  "/ai-assistant": "AI Assistant",
  "/reports": "Reports",
  "/settings": "Settings",
};

// ── Notification Icon ────────────────────────────────────────
function NotifIcon({ type }: { type: "critical" | "success" | "info" }) {
  if (type === "critical") return <AlertTriangle size={14} className="text-red-400" />;
  if (type === "success") return <Check size={14} className="text-neon-green" />;
  return <Info size={14} className="text-cyan" />;
}

// ── TopNav Props ─────────────────────────────────────────────
interface TopNavProps {
  onMenuToggle: () => void;
}

export function TopNav({ onMenuToggle }: TopNavProps) {
  const pathname = usePathname();
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const pageLabel = PAGE_LABELS[pathname] ?? "Overview";
  const unreadCount = MOCK_NOTIFICATIONS.filter((n) => !n.isRead).length;

  return (
    <header className="sticky top-0 z-30 w-full h-16 bg-bg-surface/80 backdrop-blur-glass border-b border-white/[0.06] flex items-center px-4 md:px-6 gap-4">
      {/* ── Mobile hamburger ───────────────────────────── */}
      <button
        onClick={onMenuToggle}
        className="md:hidden p-2 rounded-xl text-white/50 hover:text-white hover:bg-white/5 transition-colors"
        aria-label="Open navigation menu"
      >
        <Menu size={18} />
      </button>

      {/* ── Breadcrumb ─────────────────────────────────── */}
      <div className="flex items-center gap-2 min-w-0">
        <Shield size={14} className="text-neon-green flex-shrink-0" />
        <ChevronRight size={12} className="text-white/20 flex-shrink-0" />
        <span className="text-sm font-semibold text-white truncate">{pageLabel}</span>
      </div>

      {/* ── Spacer ─────────────────────────────────────── */}
      <div className="flex-1" />

      {/* ── System Status Pill ─────────────────────────── */}
      <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-neon-green/5 border border-neon-green/15">
        <div className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse shadow-[0_0_6px_rgba(0,255,65,0.8)]" />
        <span className="text-[11px] font-semibold text-neon-green">Protected</span>
      </div>

      {/* ── Search ─────────────────────────────────────── */}
      <div className="relative">
        <AnimatePresence>
          {isSearchOpen ? (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 220, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-2 overflow-hidden"
            >
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-3 py-2 w-full">
                <Search size={14} className="text-white/40 flex-shrink-0" />
                <input
                  autoFocus
                  placeholder="Search..."
                  className="bg-transparent text-sm text-white placeholder:text-white/30 outline-none w-full"
                />
              </div>
              <button
                onClick={() => setIsSearchOpen(false)}
                className="p-1.5 text-white/40 hover:text-white"
              >
                <X size={14} />
              </button>
            </motion.div>
          ) : (
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2 rounded-xl text-white/40 hover:text-white hover:bg-white/5 transition-colors"
              aria-label="Open search"
            >
              <Search size={16} />
            </button>
          )}
        </AnimatePresence>
      </div>

      {/* ── Notifications ──────────────────────────────── */}
      <div className="relative">
        <button
          id="notifications-btn"
          onClick={() => setIsNotifOpen(!isNotifOpen)}
          className="relative p-2 rounded-xl text-white/40 hover:text-white hover:bg-white/5 transition-colors"
          aria-label="Toggle notifications"
        >
          <Bell size={16} />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 shadow-[0_0_6px_rgba(255,60,60,0.8)]" />
          )}
        </button>

        {/* Notifications dropdown */}
        <AnimatePresence>
          {isNotifOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setIsNotifOpen(false)}
              />
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-12 w-80 bg-bg-elevated border border-white/10 rounded-2xl shadow-glass z-50 overflow-hidden"
              >
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06]">
                  <span className="text-sm font-bold text-white">Notifications</span>
                  {unreadCount > 0 && (
                    <span className="px-2 py-0.5 text-[10px] font-bold bg-red-500/20 text-red-400 border border-red-500/30 rounded-full">
                      {unreadCount} new
                    </span>
                  )}
                </div>

                {/* Notification list */}
                <div className="divide-y divide-white/[0.04]">
                  {MOCK_NOTIFICATIONS.map((notif) => (
                    <div
                      key={notif.id}
                      className={cn(
                        "flex gap-3 px-4 py-3 hover:bg-white/[0.03] transition-colors",
                        !notif.isRead && "bg-white/[0.02]"
                      )}
                    >
                      <div className="mt-0.5 flex-shrink-0">
                        <NotifIcon type={notif.type} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className={cn(
                          "text-xs font-semibold",
                          notif.isRead ? "text-white/60" : "text-white"
                        )}>
                          {notif.title}
                        </p>
                        <p className="text-[11px] text-white/40 mt-0.5 truncate">
                          {notif.description}
                        </p>
                      </div>
                      <span className="text-[10px] text-white/25 flex-shrink-0 mt-0.5">
                        {notif.time}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="px-4 py-2.5 border-t border-white/[0.06]">
                  <button className="text-xs font-semibold text-neon-green hover:text-neon-green/80 transition-colors w-full text-center">
                    View all notifications
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>

      {/* ── User Avatar ────────────────────────────────── */}
      <div className="flex items-center gap-2.5 pl-2 border-l border-white/[0.06]">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-neon-green/30 to-cyan/30 border border-neon-green/20 flex items-center justify-center flex-shrink-0">
          <span className="text-xs font-bold text-neon-green">JD</span>
        </div>
        <div className="hidden sm:block">
          <p className="text-xs font-semibold text-white leading-tight">John Doe</p>
          <p className="text-[10px] text-white/40 leading-tight">Analyst</p>
        </div>
      </div>
    </header>
  );
}
