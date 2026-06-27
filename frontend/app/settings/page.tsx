"use client";

/**
 * CyberGuard AI — Settings Page
 * Account, security, notification, and API configuration settings.
 */
import { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Shield,
  Bell,
  Key,
  Database,
  Palette,
  Globe,
  Save,
  Eye,
  EyeOff,
  CheckCircle2,
} from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { GlassCard } from "@/components/ui/GlassCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";

// ── Settings Sections ──────────────────────────────────────────
const SECTIONS = [
  { id: "profile", label: "Profile", icon: User },
  { id: "security", label: "Security", icon: Shield },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "api", label: "API Keys", icon: Key },
  { id: "database", label: "Database", icon: Database },
  { id: "appearance", label: "Appearance", icon: Palette },
];

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={`relative w-10 h-5 rounded-full transition-colors duration-200 flex-shrink-0 ${
        checked ? "bg-neon-green" : "bg-white/10"
      }`}
      aria-checked={checked}
      role="switch"
    >
      <span
        className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform duration-200 ${
          checked ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

function SettingRow({ label, description, children }: {
  label: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-4 border-b border-white/[0.05] last:border-0">
      <div>
        <p className="text-sm font-semibold text-white">{label}</p>
        {description && <p className="text-xs text-white/35 mt-0.5">{description}</p>}
      </div>
      <div className="flex-shrink-0">{children}</div>
    </div>
  );
}

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState("profile");
  const [showApiKey, setShowApiKey] = useState(false);
  const [saved, setSaved] = useState(false);

  // Notification toggles
  const [notifs, setNotifs] = useState({
    criticalAlerts: true,
    scanComplete: true,
    weeklyReport: false,
    newDevice: true,
    aiInsights: false,
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="Settings"
        subtitle="Manage your account, security preferences, and platform configuration."
        accent="green"
        actions={
          <Button
            variant="primary"
            icon={saved ? <CheckCircle2 size={14} /> : <Save size={14} />}
            onClick={handleSave}
          >
            {saved ? "Saved!" : "Save Changes"}
          </Button>
        }
      />

      <div className="flex gap-6">
        {/* ── Sidebar navigation ────────────────────────── */}
        <div className="w-48 flex-shrink-0 hidden md:block">
          <GlassCard padding="sm">
            <nav className="space-y-0.5">
              {SECTIONS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveSection(id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    activeSection === id
                      ? "bg-neon-green/10 text-neon-green border border-neon-green/20"
                      : "text-white/50 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <Icon size={14} />
                  {label}
                </button>
              ))}
            </nav>
          </GlassCard>
        </div>

        {/* ── Settings content ──────────────────────────── */}
        <div className="flex-1 min-w-0 space-y-6">
          {/* Profile Section */}
          {activeSection === "profile" && (
            <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}>
              <GlassCard>
                <h2 className="text-sm font-bold text-white mb-6 flex items-center gap-2">
                  <User size={14} className="text-neon-green" /> Profile Settings
                </h2>

                {/* Avatar */}
                <div className="flex items-center gap-4 mb-6 pb-6 border-b border-white/[0.06]">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-neon-green/30 to-cyan/30 border border-neon-green/20 flex items-center justify-center">
                    <span className="text-2xl font-black text-neon-green">JD</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">John Doe</p>
                    <p className="text-xs text-white/40">Security Analyst</p>
                    <button className="text-xs font-semibold text-neon-green mt-1 hover:text-neon-green/70 transition-colors">
                      Change avatar
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { label: "Full Name", value: "John Doe", placeholder: "Your full name" },
                    { label: "Username", value: "jdoe", placeholder: "Username" },
                    { label: "Email Address", value: "john@cyberguard.ai", placeholder: "Email" },
                    { label: "Job Title", value: "Security Analyst", placeholder: "Job title" },
                  ].map(({ label, value, placeholder }) => (
                    <div key={label}>
                      <label className="block text-xs font-semibold text-white/50 mb-2 uppercase tracking-wider">
                        {label}
                      </label>
                      <input
                        type="text"
                        defaultValue={value}
                        placeholder={placeholder}
                        className="input-field text-sm"
                      />
                    </div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          )}

          {/* Security Section */}
          {activeSection === "security" && (
            <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}>
              <GlassCard>
                <h2 className="text-sm font-bold text-white mb-6 flex items-center gap-2">
                  <Shield size={14} className="text-neon-green" /> Security Settings
                </h2>
                <div className="space-y-1">
                  <SettingRow
                    label="Two-Factor Authentication"
                    description="Add an extra layer of security to your account"
                  >
                    <Toggle checked={true} onChange={() => {}} />
                  </SettingRow>
                  <SettingRow
                    label="Session Timeout"
                    description="Automatically log out after inactivity"
                  >
                    <select className="input-field py-1.5 text-xs w-32">
                      <option>30 minutes</option>
                      <option>1 hour</option>
                      <option>4 hours</option>
                      <option>Never</option>
                    </select>
                  </SettingRow>
                  <SettingRow
                    label="Login Notifications"
                    description="Get alerted when your account is accessed from a new device"
                  >
                    <Toggle checked={true} onChange={() => {}} />
                  </SettingRow>
                  <SettingRow
                    label="IP Whitelist"
                    description="Restrict access to specific IP ranges"
                  >
                    <Toggle checked={false} onChange={() => {}} />
                  </SettingRow>
                </div>
              </GlassCard>

              <GlassCard>
                <h3 className="text-sm font-bold text-white mb-4">Change Password</h3>
                <div className="space-y-3">
                  {["Current Password", "New Password", "Confirm New Password"].map((label) => (
                    <div key={label}>
                      <label className="block text-xs font-semibold text-white/50 mb-1.5 uppercase tracking-wider text-[10px]">
                        {label}
                      </label>
                      <input type="password" placeholder="••••••••" className="input-field text-sm" />
                    </div>
                  ))}
                  <Button variant="secondary" className="mt-2">
                    Update Password
                  </Button>
                </div>
              </GlassCard>
            </motion.div>
          )}

          {/* Notifications Section */}
          {activeSection === "notifications" && (
            <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}>
              <GlassCard>
                <h2 className="text-sm font-bold text-white mb-6 flex items-center gap-2">
                  <Bell size={14} className="text-neon-green" /> Notification Preferences
                </h2>
                <div className="space-y-1">
                  <SettingRow label="Critical Threat Alerts" description="Immediate alerts for critical and high severity threats">
                    <Toggle checked={notifs.criticalAlerts} onChange={(v) => setNotifs({ ...notifs, criticalAlerts: v })} />
                  </SettingRow>
                  <SettingRow label="Scan Completion" description="Notify when network or website scans finish">
                    <Toggle checked={notifs.scanComplete} onChange={(v) => setNotifs({ ...notifs, scanComplete: v })} />
                  </SettingRow>
                  <SettingRow label="Weekly Security Report" description="Receive a weekly digest of your security posture">
                    <Toggle checked={notifs.weeklyReport} onChange={(v) => setNotifs({ ...notifs, weeklyReport: v })} />
                  </SettingRow>
                  <SettingRow label="New Device Detected" description="Alert when an unknown device joins the network">
                    <Toggle checked={notifs.newDevice} onChange={(v) => setNotifs({ ...notifs, newDevice: v })} />
                  </SettingRow>
                  <SettingRow label="AI Insights" description="Proactive threat intelligence from the AI assistant">
                    <Toggle checked={notifs.aiInsights} onChange={(v) => setNotifs({ ...notifs, aiInsights: v })} />
                  </SettingRow>
                </div>
              </GlassCard>
            </motion.div>
          )}

          {/* API Keys Section */}
          {activeSection === "api" && (
            <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}>
              <GlassCard>
                <h2 className="text-sm font-bold text-white mb-6 flex items-center gap-2">
                  <Key size={14} className="text-neon-green" /> API Configuration
                </h2>
                <div className="space-y-5">
                  <div>
                    <label className="block text-xs font-semibold text-white/50 mb-2 uppercase tracking-wider">
                      Google Gemini API Key
                    </label>
                    <div className="relative">
                      <input
                        type={showApiKey ? "text" : "password"}
                        placeholder="AIza..."
                        defaultValue="AIzaSyD••••••••••••••••••••••••"
                        className="input-field font-mono text-sm pr-10"
                      />
                      <button
                        onClick={() => setShowApiKey(!showApiKey)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                      >
                        {showApiKey ? <EyeOff size={14} /> : <Eye size={14} />}
                      </button>
                    </div>
                    <p className="text-[11px] text-white/30 mt-1.5">
                      Required for the AI Assistant. Get your key at{" "}
                      <a href="https://makersuite.google.com" target="_blank" className="text-neon-green hover:underline">
                        makersuite.google.com
                      </a>
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-white/50 mb-2 uppercase tracking-wider">
                      Backend API URL
                    </label>
                    <input
                      type="url"
                      defaultValue="http://localhost:8000"
                      className="input-field font-mono text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-white/50 mb-2 uppercase tracking-wider">
                      CyberGuard Platform API Key
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="password"
                        value="cg_live_••••••••••••••••••••••"
                        readOnly
                        className="input-field font-mono text-sm flex-1"
                      />
                      <Button variant="secondary" size="sm">Regenerate</Button>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          )}

          {/* Database / Appearance sections (simple placeholders) */}
          {(activeSection === "database" || activeSection === "appearance") && (
            <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}>
              <GlassCard className="text-center py-16">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4">
                  {activeSection === "database" ? <Database size={20} className="text-white/30" /> : <Palette size={20} className="text-white/30" />}
                </div>
                <p className="text-sm font-bold text-white mb-2">
                  {activeSection === "database" ? "Database Configuration" : "Appearance Settings"}
                </p>
                <p className="text-xs text-white/35 max-w-xs mx-auto">
                  {activeSection === "database"
                    ? "Database connection settings are managed via the backend .env file. See docs/SETUP.md for details."
                    : "Theme customization options including accent colors, layout density, and font preferences are coming soon."}
                </p>
              </GlassCard>
            </motion.div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
