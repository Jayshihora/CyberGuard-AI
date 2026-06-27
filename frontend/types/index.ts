/**
 * CyberGuard AI — Shared TypeScript Types
 * Central type definitions used across the frontend.
 */

// ── Navigation ────────────────────────────────────────────────
export interface NavItem {
  label: string;
  href: string;
  icon: string; // Lucide icon name
  badge?: string | number;
  isActive?: boolean;
}

// ── User ──────────────────────────────────────────────────────
export type UserRole = "admin" | "analyst" | "viewer";

export interface User {
  id: number;
  email: string;
  username: string;
  full_name?: string;
  role: UserRole;
  is_active: boolean;
  avatar_url?: string;
  last_login?: string;
}

// ── Scan ──────────────────────────────────────────────────────
export type ScanType = "network" | "website";
export type ScanStatus = "pending" | "running" | "completed" | "failed";
export type ThreatLevel = "critical" | "high" | "medium" | "low" | "info";

export interface ScanResult {
  id: number;
  scan_type: ScanType;
  target: string;
  status: ScanStatus;
  threat_level?: ThreatLevel;
  summary?: string;
  vulnerabilities_count: number;
  open_ports_count: number;
  created_at: string;
  completed_at?: string;
}

// ── Report ────────────────────────────────────────────────────
export interface Report {
  id: number;
  title: string;
  description?: string;
  threat_level: ThreatLevel;
  is_published: boolean;
  created_at: string;
  updated_at?: string;
  author_id: number;
}

// ── Dashboard Stats ───────────────────────────────────────────
export interface StatCard {
  label: string;
  value: string | number;
  change?: string;
  changeType?: "up" | "down" | "neutral";
  color?: "green" | "cyan" | "red" | "yellow";
}

// ── Alert ─────────────────────────────────────────────────────
export interface SecurityAlert {
  id: string;
  title: string;
  description: string;
  severity: ThreatLevel;
  source: string;
  timestamp: string;
  isRead: boolean;
}

// ── AI Chat ───────────────────────────────────────────────────
export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

// ── API Responses ─────────────────────────────────────────────
export interface ApiError {
  detail: string;
  code?: string;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
}
