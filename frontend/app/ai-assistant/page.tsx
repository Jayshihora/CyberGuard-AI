"use client";

/**
 * CyberGuard AI — AI Assistant Page
 * Gemini-powered cybersecurity chat interface.
 */
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  Send,
  User,
  Sparkles,
  Shield,
  AlertTriangle,
  FileText,
  Network,
  Trash2,
  Copy,
  CheckCheck,
} from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { GlassCard } from "@/components/ui/GlassCard";
import { PageHeader } from "@/components/ui/PageHeader";

// ── Types ─────────────────────────────────────────────────────
interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

// ── Quick Prompts ─────────────────────────────────────────────
const QUICK_PROMPTS = [
  { icon: <AlertTriangle size={12} />, label: "Analyze a CVE", prompt: "Explain CVE-2024-1234 and how to mitigate it." },
  { icon: <Shield size={12} />, label: "Threat Analysis", prompt: "What are the indicators of a SQL injection attack?" },
  { icon: <Network size={12} />, label: "Network Security", prompt: "How do I harden an SSH server configuration?" },
  { icon: <FileText size={12} />, label: "Write a Report", prompt: "Write a brief security incident report template." },
];

// ── Mock AI Response ──────────────────────────────────────────
const MOCK_RESPONSE = `I'm **CyberGuard AI**, your cybersecurity analysis assistant powered by Google Gemini.

I can help you with:
- 🔍 **CVE Analysis** — Explain vulnerabilities and their severity
- 🛡️ **Threat Intelligence** — Analyze attack patterns and IOCs
- 🔧 **Remediation Advice** — Step-by-step fixes for security issues
- 📋 **Report Writing** — Generate professional security documentation
- 🌐 **Network Security** — Hardening guides and best practices

**Note:** The Gemini API integration is scaffolded and ready — add your \`GEMINI_API_KEY\` to the backend \`.env\` file to enable live responses.

What security challenge can I help you with today?`;

// ── Message Component ──────────────────────────────────────────
function ChatBubble({ message }: { message: Message }) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === "user";

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}
    >
      {/* Avatar */}
      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
        isUser
          ? "bg-gradient-to-br from-neon-green/30 to-cyan/30 border border-neon-green/20"
          : "bg-gradient-to-br from-cyan/20 to-neon-green/20 border border-cyan/20"
      }`}>
        {isUser ? (
          <User size={14} className="text-neon-green" />
        ) : (
          <Bot size={14} className="text-cyan" />
        )}
      </div>

      {/* Bubble */}
      <div className={`group max-w-[80%] relative ${isUser ? "items-end" : "items-start"} flex flex-col gap-1`}>
        <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
          isUser
            ? "bg-neon-green/10 border border-neon-green/20 text-white rounded-tr-sm"
            : "bg-white/[0.04] border border-white/[0.08] text-white/80 rounded-tl-sm"
        }`}>
          {/* Render content with basic markdown-like formatting */}
          <div
            className="prose-custom"
            dangerouslySetInnerHTML={{
              __html: message.content
                .replace(/\*\*(.*?)\*\*/g, "<strong class='text-white font-bold'>$1</strong>")
                .replace(/`(.*?)`/g, "<code class='text-neon-green font-mono text-xs bg-neon-green/10 px-1 py-0.5 rounded'>$1</code>")
                .replace(/\n/g, "<br />")
                .replace(/- (.*)/g, "<span class='flex items-start gap-1.5 mt-1'><span class='text-neon-green mt-1'>•</span><span>$1</span></span>"),
            }}
          />
        </div>

        {/* Actions */}
        <div className={`flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity ${isUser ? "flex-row-reverse" : ""}`}>
          <span className="text-[10px] text-white/20">
            {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </span>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 text-[10px] text-white/30 hover:text-white/60 transition-colors"
          >
            {copied ? <CheckCheck size={10} className="text-neon-green" /> : <Copy size={10} />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// ── Main Page ─────────────────────────────────────────────────
export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: MOCK_RESPONSE,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const sendMessage = async (content: string) => {
    if (!content.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulated response delay — replace with real Gemini API call
    await new Promise((r) => setTimeout(r, 1500));

    const aiMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: `This is a simulated response to: **"${content}"**\n\nConnect the Gemini API by adding your \`GEMINI_API_KEY\` to the backend \`.env\` file and hitting the \`POST /ai/chat\` endpoint.`,
      timestamp: new Date(),
    };

    setIsTyping(false);
    setMessages((prev) => [...prev, aiMsg]);
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="AI Security Assistant"
        subtitle="Powered by Google Gemini — expert cybersecurity analysis and threat intelligence."
        accent="cyan"
        actions={
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan/5 border border-cyan/15">
              <Sparkles size={12} className="text-cyan animate-pulse" />
              <span className="text-xs font-semibold text-cyan">Gemini 1.5 Pro</span>
            </div>
            <button
              onClick={() => setMessages([{
                id: "welcome",
                role: "assistant",
                content: MOCK_RESPONSE,
                timestamp: new Date(),
              }])}
              className="p-2 rounded-xl text-white/30 hover:text-white hover:bg-white/5 transition-colors"
              aria-label="Clear chat"
            >
              <Trash2 size={14} />
            </button>
          </div>
        }
      />

      <div className="flex flex-col" style={{ height: "calc(100vh - 220px)" }}>
        <GlassCard className="flex flex-col flex-1 overflow-hidden" padding="none">
          {/* ── Chat Messages ─────────────────────────── */}
          <div className="flex-1 overflow-y-auto p-5 space-y-5">
            {messages.map((msg) => (
              <ChatBubble key={msg.id} message={msg} />
            ))}

            {/* Typing indicator */}
            <AnimatePresence>
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex gap-3"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan/20 to-neon-green/20 border border-cyan/20 flex items-center justify-center flex-shrink-0">
                    <Bot size={14} className="text-cyan" />
                  </div>
                  <div className="px-4 py-3 rounded-2xl rounded-tl-sm bg-white/[0.04] border border-white/[0.08] flex items-center gap-1.5">
                    {[0, 0.2, 0.4].map((delay) => (
                      <motion.div
                        key={delay}
                        animate={{ scale: [1, 1.4, 1], opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 0.8, repeat: Infinity, delay }}
                        className="w-1.5 h-1.5 rounded-full bg-cyan"
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <div ref={endRef} />
          </div>

          {/* ── Quick Prompts ─────────────────────────── */}
          <div className="px-5 py-3 border-t border-white/[0.06] flex gap-2 overflow-x-auto no-scrollbar">
            {QUICK_PROMPTS.map(({ icon, label, prompt }) => (
              <button
                key={label}
                onClick={() => sendMessage(prompt)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] font-semibold text-white/50 hover:text-white hover:border-neon-green/20 hover:bg-neon-green/5 transition-all whitespace-nowrap flex-shrink-0"
              >
                <span className="text-neon-green">{icon}</span>
                {label}
              </button>
            ))}
          </div>

          {/* ── Input Box ─────────────────────────────── */}
          <div className="px-5 py-4 border-t border-white/[0.06]">
            <div className="flex items-end gap-3">
              <div className="flex-1 relative">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      sendMessage(input);
                    }
                  }}
                  placeholder="Ask about threats, CVEs, vulnerabilities, or request a security analysis..."
                  rows={1}
                  className="input-field resize-none pr-12 py-3 text-sm leading-relaxed max-h-32 overflow-y-auto"
                  style={{ minHeight: "48px" }}
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => sendMessage(input)}
                disabled={!input.trim() || isTyping}
                className="flex-shrink-0 w-11 h-11 rounded-xl bg-gradient-to-br from-neon-green to-neon-green-600 flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed shadow-neon-green-sm transition-all"
                aria-label="Send message"
              >
                <Send size={16} className="text-bg-base" />
              </motion.button>
            </div>
            <p className="text-[10px] text-white/20 mt-2 text-center">
              Press Enter to send · Shift+Enter for newline · Gemini API key required for live responses
            </p>
          </div>
        </GlassCard>
      </div>
    </DashboardLayout>
  );
}
