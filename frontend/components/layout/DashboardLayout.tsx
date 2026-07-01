"use client";

/**
 * DashboardLayout — Enterprise authenticated layout.
 * Composes animated Sidebar + TopNav + page content area.
 * Uses the spacing scale: 32px horizontal padding, max-width 1560px.
 */
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sidebar } from "./Sidebar";
import { TopNav } from "./TopNav";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  return (
    <div
      className="flex h-screen overflow-hidden"
      style={{ background: "#0a0a0f" }}
    >
      {/* Sidebar */}
      <Sidebar
        isMobileOpen={isMobileNavOpen}
        onMobileClose={() => setIsMobileNavOpen(false)}
      />

      {/* Main content column */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <TopNav onMenuToggle={() => setIsMobileNavOpen((o) => !o)} />

        <main
          className="flex-1 overflow-y-auto"
          style={{ background: "#0a0a0f" }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={typeof window !== "undefined" ? window.location.pathname : "page"}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              /* ── spacing scale:
                 py: 40px desktop → 32px tablet → 24px mobile
                 px: 32px desktop → 24px tablet → 16px mobile
                 max-width: 1560px, centred
              ── */
              style={{
                minHeight: "100%",
                padding: "40px 32px",
                maxWidth: 1560,
                marginLeft: "auto",
                marginRight: "auto",
                width: "100%",
              }}
              className="dash-layout-inner"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <style>{`
        @media (max-width: 1280px) {
          .dash-layout-inner { padding: 32px 24px !important; }
        }
        @media (max-width: 768px) {
          .dash-layout-inner { padding: 24px 16px !important; }
        }
      `}</style>
    </div>
  );
}
