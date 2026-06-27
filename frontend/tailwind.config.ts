/**
 * CyberGuard AI — Tailwind CSS v4 Configuration
 * In Tailwind v4, most configuration is done via @theme in globals.css.
 * This file is kept for any plugin additions.
 */
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
};

export default config;
