/**
 * CyberGuard AI — Login Page
 */
import type { Metadata } from "next";
import LoginForm from "./LoginForm";

export const metadata: Metadata = {
  title: "Login",
  description: "Sign in to CyberGuard AI security platform",
};

export default function LoginPage() {
  return <LoginForm />;
}
