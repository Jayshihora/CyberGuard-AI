"use client";

/**
 * Sidebar — Main navigation sidebar component.
 * Features: collapsible on desktop, animated transitions, active state highlighting,
 * mobile-first responsive design via drawer overlay.
 */
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  LayoutDashboard,
  Network,
  Globe,
  Bot,
  FileText,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Activity,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

// ── Navigation Items ────────────────────────────────────────
const NAV_ITEMS = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Network Scanner", href: "/network-scanner", icon: Network },
  { label: "Website Scanner", href: "/website-scanner", icon: Globe },
  { label: "AI Assistant", href: "/ai-assistant", icon: Bot },
  { label: "Reports", href: "/reports", icon: FileText },
  { label: "Settings", href: "/settings", icon: Settings },
] as const;

// ── NavItem Component ────────────────────────────────────────
interface NavItemProps {
  icon: React.ElementType;
  label: string;
  href: string;
  isActive: boolean;
  isCollapsed: boolean;
}

function NavItem({ icon: Icon, label, href, isActive, isCollapsed }: NavItemProps) {
  return (
    <Link href={href} className="block">
      <motion.div
        whileHover={{ x: isCollapsed ? 0 : 3 }}
        className={cn(
          "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200",
          "group relative",
          isActive
            ? "bg-neon-green/10 text-neon-green border border-neon-green/20"
            : "text-white/50 hover:text-white hover:bg-white/5"
        )}
      >
        {/* Active indicator bar */}
        {isActive && (
          <motion.div
            layoutId="active-nav"
            className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-neon-green rounded-r-full shadow-neon-green-sm"
          />
        )}

        {/* Icon */}
        <div className="relative flex-shrink-0">
          <Icon
            className={cn(
              "w-4.5 h-4.5 transition-colors",
              isActive ? "text-neon-green" : "text-white/40 group-hover:text-white/70"
            )}
            size={18}
          />
          {/* Glow on active */}
          {isActive && (
            <div className="absolute inset-0 blur-sm bg-neon-green/40 rounded" />
          )}
        </div>

        {/* Label — hidden when collapsed */}
        <AnimatePresence>
          {!isCollapsed && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.2 }}
              className={cn(
                "text-sm font-medium whitespace-nowrap overflow-hidden",
                isActive ? "text-neon-green" : ""
              )}
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>

        {/* Tooltip when collapsed */}
        {isCollapsed && (
          <div className="absolute left-full ml-3 px-2.5 py-1.5 rounded-lg bg-bg-elevated border border-white/10 text-xs font-medium text-white whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 z-50 shadow-glass">
            {label}
          </div>
        )}
      </motion.div>
    </Link>
  );
}

// ── Sidebar Props ────────────────────────────────────────────
interface SidebarProps {
  isMobileOpen: boolean;
  onMobileClose: () => void;
}

export function Sidebar({ isMobileOpen, onMobileClose }: SidebarProps) {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* ── Logo ──────────────────────────────────────────── */}
      <div className={cn(
        "flex items-center gap-3 px-4 py-5 border-b border-white/[0.06]",
        isCollapsed ? "justify-center" : "justify-between"
      )}>
        <Link href="/" className="flex items-center gap-2.5 min-w-0">
          <div className="relative flex-shrink-0">
            <div className="w-8 h-8 rounded-lg bg-neon-green/10 border border-neon-green/30 flex items-center justify-center">
              <Shield className="w-4.5 h-4.5 text-neon-green" size={18} />
            </div>
            <div className="absolute inset-0 rounded-lg blur-md bg-neon-green/20" />
          </div>
          <AnimatePresence>
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="min-w-0"
              >
                <p className="text-sm font-bold text-white leading-tight truncate">
                  CyberGuard
                </p>
                <p className="text-[10px] font-semibold text-neon-green tracking-widest uppercase">
                  AI Platform
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </Link>

        {/* Collapse toggle — desktop only */}
        {!isCollapsed && (
          <button
            onClick={() => setIsCollapsed(true)}
            className="hidden md:flex p-1.5 rounded-lg text-white/30 hover:text-white hover:bg-white/5 transition-colors"
            aria-label="Collapse sidebar"
          >
            <ChevronLeft size={14} />
          </button>
        )}
      </div>

      {/* ── Expand button (collapsed state) ─────────────── */}
      {isCollapsed && (
        <button
          onClick={() => setIsCollapsed(false)}
          className="hidden md:flex mx-auto mt-2 p-1.5 rounded-lg text-white/30 hover:text-white hover:bg-white/5 transition-colors"
          aria-label="Expand sidebar"
        >
          <ChevronRight size={14} />
        </button>
      )}

      {/* ── Status indicator ─────────────────────────────── */}
      <AnimatePresence>
        {!isCollapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mx-3 mt-4 mb-2 px-3 py-2 rounded-xl bg-neon-green/5 border border-neon-green/15 flex items-center gap-2"
          >
            <Activity size={12} className="text-neon-green animate-pulse" />
            <span className="text-[11px] font-semibold text-neon-green">
              System Online
            </span>
            <div className="ml-auto w-1.5 h-1.5 rounded-full bg-neon-green shadow-[0_0_6px_rgba(0,255,65,0.8)] animate-pulse" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Navigation Items ──────────────────────────────── */}
      <nav className="flex-1 px-3 py-2 space-y-0.5 overflow-y-auto no-scrollbar">
        <AnimatePresence>
          {!isCollapsed && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="px-3 pt-2 pb-1.5 text-[10px] font-bold text-white/25 uppercase tracking-widest"
            >
              Navigation
            </motion.p>
          )}
        </AnimatePresence>

        {NAV_ITEMS.map((item) => (
          <NavItem
            key={item.href}
            icon={item.icon}
            label={item.label}
            href={item.href}
            isActive={pathname === item.href || pathname.startsWith(item.href + "/")}
            isCollapsed={isCollapsed}
          />
        ))}
      </nav>

      {/* ── Footer / User ─────────────────────────────────── */}
      <div className="px-3 pb-4 border-t border-white/[0.06] pt-4">
        <div className={cn(
          "flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group",
          isCollapsed && "justify-center"
        )}>
          {/* Avatar */}
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-neon-green/30 to-cyan/30 flex items-center justify-center flex-shrink-0 border border-neon-green/20">
            <span className="text-xs font-bold text-neon-green">JD</span>
          </div>
          <AnimatePresence>
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 min-w-0"
              >
                <p className="text-xs font-semibold text-white truncate">John Doe</p>
                <p className="text-[10px] text-white/40 truncate">Security Analyst</p>
              </motion.div>
            )}
          </AnimatePresence>
          {!isCollapsed && (
            <LogOut size={14} className="text-white/20 group-hover:text-red-400 transition-colors flex-shrink-0" />
          )}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* ── Desktop Sidebar ──────────────────────────────── */}
      <motion.aside
        animate={{ width: isCollapsed ? 72 : 260 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        className="hidden md:flex flex-col h-screen sticky top-0 bg-bg-surface border-r border-white/[0.06] overflow-hidden flex-shrink-0 z-40"
      >
        {sidebarContent}
      </motion.aside>

      {/* ── Mobile Drawer ────────────────────────────────── */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onMobileClose}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
            />
            {/* Drawer */}
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed left-0 top-0 h-full w-[260px] bg-bg-surface border-r border-white/[0.06] z-50 md:hidden"
            >
              {/* Close button */}
              <button
                onClick={onMobileClose}
                className="absolute top-4 right-4 p-1.5 rounded-lg text-white/40 hover:text-white hover:bg-white/5 transition-colors"
              >
                <X size={16} />
              </button>
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
