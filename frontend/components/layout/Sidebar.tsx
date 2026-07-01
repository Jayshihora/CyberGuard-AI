"use client";

/**
 * Sidebar — Enterprise navigation sidebar component.
 * Features: animated expand/collapse (260px ↔ 72px), categorised nav with badges,
 * active neon-green glow, system status indicator, user footer, mobile drawer overlay.
 */
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  LayoutDashboard,
  Radar,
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

// ── Navigation Config ────────────────────────────────────────
const NAV_SECTIONS = [
  {
    label: "Overview",
    items: [
      { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
      { label: "Threat Intel", href: "/dashboard", icon: Radar, badge: "14" },
    ],
  },
  {
    label: "Scanning",
    items: [
      { label: "Network Scanner", href: "/network-scanner", icon: Network },
      { label: "Web Scanner", href: "/website-scanner", icon: Globe },
    ],
  },
  {
    label: "Intelligence",
    items: [
      { label: "AI Assistant", href: "/ai-assistant", icon: Bot, badge: "NEW" },
      { label: "Reports", href: "/reports", icon: FileText },
    ],
  },
  {
    label: "System",
    items: [{ label: "Settings", href: "/settings", icon: Settings }],
  },
];

// ── NavItem ──────────────────────────────────────────────────
interface NavItemProps {
  icon: React.ElementType;
  label: string;
  href: string;
  isActive: boolean;
  isCollapsed: boolean;
  badge?: string;
}

function NavItem({
  icon: Icon,
  label,
  href,
  isActive,
  isCollapsed,
  badge,
}: NavItemProps) {
  const isNewBadge = badge === "NEW";

  return (
    <Link href={href} className="block" aria-current={isActive ? "page" : undefined}>
      <motion.div
        whileHover={{ x: isCollapsed ? 0 : 4 }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        className={cn(
          "group relative flex min-h-11 items-center rounded-xl transition-all duration-200",
          isCollapsed ? "justify-center px-0 py-3" : "gap-3 px-3 py-3",
          isActive
            ? "bg-neon-green/10 text-neon-green shadow-[inset_0_0_0_1px_rgba(0,255,65,0.13),0_8px_28px_rgba(0,255,65,0.07)]"
            : "text-white/55 hover:text-white hover:bg-white/[0.06]"
        )}
        style={
          isActive
            ? { borderLeft: "3px solid #00FF41" }
            : { borderLeft: "3px solid transparent" }
        }
      >
        {/* Active glow backdrop */}
        {isActive && (
          <motion.div
            layoutId="active-nav-glow"
            className="absolute inset-0 rounded-xl"
            style={{
              background:
                "linear-gradient(90deg, rgba(0,255,65,0.14) 0%, rgba(0,255,65,0.04) 44%, transparent 100%)",
            }}
          />
        )}

        {/* Icon */}
        <div className="relative z-10 flex h-5 w-5 flex-shrink-0 items-center justify-center">
          <Icon
            className={cn(
              "transition-colors",
              isActive
                ? "text-neon-green drop-shadow-[0_0_6px_rgba(0,255,65,0.7)]"
                : "text-white/40 group-hover:text-white/80"
            )}
            size={19}
          />
        </div>

        {/* Label */}
        <AnimatePresence>
          {!isCollapsed && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.2 }}
              className={cn(
                "z-10 flex-1 overflow-hidden whitespace-nowrap text-sm font-medium leading-none",
                isActive ? "text-neon-green" : ""
              )}
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>

        {/* Badge */}
        <AnimatePresence>
          {!isCollapsed && badge && (
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className={cn(
                "z-10 flex-shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold leading-none",
                isNewBadge
                  ? "bg-cyan/20 text-cyan border border-cyan/30"
                  : "bg-red-500/20 text-red-400 border border-red-500/30"
              )}
            >
              {badge}
            </motion.span>
          )}
        </AnimatePresence>

        {/* Collapsed tooltip */}
        {isCollapsed && (
          <div className="pointer-events-none absolute left-full top-1/2 z-50 ml-3 flex -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-lg border border-white/10 bg-[#1a1a2e] px-3 py-2 text-xs font-medium text-white opacity-0 shadow-[0_8px_32px_rgba(0,0,0,0.5)] transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100">
            {label}
            {badge && (
              <span
                className={cn(
                  "px-1.5 py-0.5 rounded-full text-[10px] font-bold",
                  isNewBadge
                    ? "bg-cyan/20 text-cyan"
                    : "bg-red-500/20 text-red-400"
                )}
              >
                {badge}
              </span>
            )}
          </div>
        )}
      </motion.div>
    </Link>
  );
}

// ── Sidebar Props ─────────────────────────────────────────────
interface SidebarProps {
  isMobileOpen: boolean;
  onMobileClose: () => void;
}

export function Sidebar({ isMobileOpen, onMobileClose }: SidebarProps) {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  const renderSidebarContent = (collapsed: boolean, isMobile = false) => (
    <div className="flex flex-col h-full">
      {/* ── Logo / Branding ─────────────────────────── */}
      <div
        className={cn(
          "flex min-h-16 items-center gap-3 border-b border-white/[0.06] px-4 py-4",
          collapsed ? "justify-center" : "justify-between"
        )}
      >
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <div className="relative flex-shrink-0">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-neon-green/30 bg-neon-green/10">
              <Shield className="text-neon-green" size={18} />
            </div>
            <div className="absolute inset-0 rounded-lg blur-md bg-neon-green/25 pointer-events-none" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="min-w-0"
              >
                <p className="text-sm font-bold text-white leading-tight tracking-tight">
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
        {!collapsed && !isMobile && (
          <button
            onClick={() => setIsCollapsed(true)}
            className="hidden h-9 w-9 items-center justify-center rounded-lg text-white/35 transition-colors hover:bg-white/5 hover:text-white md:flex"
            aria-label="Collapse sidebar"
          >
            <ChevronLeft size={16} />
          </button>
        )}
      </div>

      {/* ── Expand button (collapsed state) ──────────── */}
      {collapsed && !isMobile && (
        <div className="hidden justify-center mt-3 md:flex">
          <button
            onClick={() => setIsCollapsed(false)}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-white/35 transition-colors hover:bg-white/5 hover:text-white"
            aria-label="Expand sidebar"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      )}

      {/* ── System Status ──────────────────────────────── */}
      <AnimatePresence>
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mx-3 mt-4 mb-2 overflow-hidden"
          >
            <div className="flex min-h-10 items-center gap-2 rounded-xl border border-neon-green/15 bg-neon-green/5 px-3 py-2">
              <Activity size={14} className="text-neon-green" />
              <span className="text-[11px] font-semibold text-neon-green">
                System Online
              </span>
              <div className="ml-auto w-2 h-2 rounded-full bg-neon-green shadow-[0_0_8px_rgba(0,255,65,0.9)] animate-pulse" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Collapsed: small pulsing dot */}
      {collapsed && (
        <div className="flex justify-center mt-4 mb-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-neon-green/15 bg-neon-green/5">
            <div className="h-2 w-2 rounded-full bg-neon-green shadow-[0_0_8px_rgba(0,255,65,0.9)] animate-pulse" />
          </div>
        </div>
      )}

      {/* ── Navigation ────────────────────────────────── */}
      <nav className="flex-1 space-y-2 overflow-y-auto px-3 py-2 no-scrollbar">
        {NAV_SECTIONS.map((section) => (
          <div key={section.label}>
            {/* Section header */}
            <AnimatePresence>
              {!collapsed && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="px-3 pb-2 pt-3 text-[10px] font-bold uppercase tracking-widest text-white/25"
                >
                  {section.label}
                </motion.p>
              )}
            </AnimatePresence>
            {collapsed && (
              <div className="mx-2 my-2 border-t border-white/[0.06]" />
            )}

            <div className="space-y-1">
              {section.items.map((item) => (
                <NavItem
                  key={`${item.href}-${item.label}`}
                  icon={item.icon}
                  label={item.label}
                  href={item.href}
                  isActive={isActive(item.href) && pathname === item.href}
                  isCollapsed={collapsed}
                  badge={item.badge}
                />
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* ── Footer: User ──────────────────────────────── */}
      <div className="border-t border-white/[0.06] px-3 pb-4 pt-3">
        <div
          className={cn(
            "group flex min-h-12 cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-white/5",
            collapsed && "justify-center px-0"
          )}
        >
          {/* Avatar */}
          <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-neon-green/25 bg-gradient-to-br from-neon-green/40 to-cyan/30 shadow-[0_0_12px_rgba(0,255,65,0.15)]">
            <span className="text-xs font-bold text-neon-green">JD</span>
          </div>

          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 min-w-0"
              >
                <p className="text-xs font-semibold text-white truncate">
                  John Doe
                </p>
                <p className="text-[10px] text-white/40 truncate">
                  Security Analyst
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {!collapsed && (
            <LogOut
              size={14}
              className="text-white/20 group-hover:text-red-400 transition-colors flex-shrink-0"
            />
          )}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* ── Desktop Sidebar ─────────────────────────── */}
      <motion.aside
        animate={{ width: isCollapsed ? 72 : 260 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        className="sticky top-0 z-40 hidden h-screen flex-shrink-0 flex-col overflow-visible border-r border-white/[0.06] bg-bg-surface md:flex"
      >
        {renderSidebarContent(isCollapsed)}
      </motion.aside>

      {/* ── Mobile Drawer ──────────────────────────────── */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={onMobileClose}
              className="fixed inset-0 z-40 bg-black/75 backdrop-blur-sm md:hidden"
            />
            {/* Drawer panel */}
            <motion.aside
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed left-0 top-0 z-50 h-full w-[min(300px,86vw)] border-r border-white/[0.08] bg-bg-surface shadow-[24px_0_80px_rgba(0,0,0,0.45)] md:hidden"
            >
              {/* Close btn */}
              <button
                onClick={onMobileClose}
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-lg text-white/50 transition-colors hover:bg-white/5 hover:text-white"
                aria-label="Close navigation"
              >
                <X size={16} />
              </button>
              {renderSidebarContent(false, true)}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
