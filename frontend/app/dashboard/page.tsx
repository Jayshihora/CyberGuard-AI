/**
 * CyberGuard AI — Dashboard Page
 */
import type { Metadata } from "next";
import DashboardContent from "./DashboardContent";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "CyberGuard AI security operations overview dashboard",
};

export default function DashboardPage() {
  return <DashboardContent />;
}
