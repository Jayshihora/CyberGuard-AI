"use client";

/**
 * AI Assistant — ChatGPT-style security AI workspace.
 * Features: conversation sidebar, message bubbles (user/assistant),
 * markdown-like message formatting with code blocks, typing animation,
 * and canned demo responses.
 */
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  User,
  Send,
  Plus,
  Search,
  Copy,
  Check,
  RefreshCw,
  Trash2,
  Download,
  X,
  MessageSquare,
  Cpu,
} from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { cn } from "@/lib/utils";

// ═══════════════════════════════════════════════════════════
// TYPES
// ═══════════════════════════════════════════════════════════
interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface Conversation {
  id: string;
  title: string;
  lastMessage: string;
  timestamp: string;
  group: "Today" | "Yesterday" | "This Week";
}

interface ConversationSidebarProps {
  activeConversation: string;
  convSearch: string;
  filteredConvs: Conversation[];
  onActiveConversationChange: (id: string) => void;
  onClearMessages: () => void;
  onSearchChange: (value: string) => void;
}

// ═══════════════════════════════════════════════════════════
// DEMO DATA
// ═══════════════════════════════════════════════════════════
const DEMO_ASSISTANT_RESPONSE = `**CVE-2024-3400 Analysis** — PAN-OS GlobalProtect RCE

**Severity:** Critical (CVSS 10.0)

**Summary:**
CVE-2024-3400 is a critical command injection vulnerability in Palo Alto Networks PAN-OS software affecting the GlobalProtect feature. An unauthenticated attacker can exploit this to execute arbitrary code with root privileges.

**Affected Versions:**
- PAN-OS 11.1 < 11.1.2-h3
- PAN-OS 11.0 < 11.0.4-h1
- PAN-OS 10.2 < 10.2.9-h1

**Attack Vector:**
The vulnerability exists in the GlobalProtect portal/gateway configuration. Attackers send crafted HTTP requests to trigger command injection.

**Remediation:**
1. Update to patched versions immediately
2. Enable Threat Prevention subscription
3. If unable to patch, disable GlobalProtect portal/gateway temporarily
4. Monitor logs for exploitation indicators:

\`\`\`bash
# Check for exploitation attempts in PAN-OS logs
grep -r "THREAT" /var/log/pan/threat.log | grep "CVE-2024-3400"

# Block known exploit IPs
set security policy block-cve-2024-3400 action deny
\`\`\`

**Risk Rating:** ⚠️ Deploy patches within 24 hours`;

const INITIAL_MESSAGES: Message[] = [
  {
    id: "1",
    role: "user",
    content:
      "Analyze CVE-2024-3400 and provide impact assessment and remediation steps",
    timestamp: new Date("2026-07-01T09:25:00.000Z"),
  },
  {
    id: "2",
    role: "assistant",
    content: DEMO_ASSISTANT_RESPONSE,
    timestamp: new Date("2026-07-01T09:26:00.000Z"),
  },
];

const CONVERSATIONS: Conversation[] = [
  {
    id: "1",
    title: "CVE-2024-3400 Analysis",
    lastMessage: "Deploy patches within 24 hours",
    timestamp: "2m ago",
    group: "Today",
  },
  {
    id: "2",
    title: "SQL Injection Defense",
    lastMessage: "Use parameterized queries...",
    timestamp: "3h ago",
    group: "Today",
  },
  {
    id: "3",
    title: "Firewall Rule Review",
    lastMessage: "Port 4444 should be blocked",
    timestamp: "Yesterday",
    group: "Yesterday",
  },
  {
    id: "4",
    title: "MITRE ATT&CK Mapping",
    lastMessage: "T1059 Command and Scripting...",
    timestamp: "2d ago",
    group: "This Week",
  },
  {
    id: "5",
    title: "Incident Response Plan",
    lastMessage: "Phase 1: Containment strategy...",
    timestamp: "3d ago",
    group: "This Week",
  },
];

const CONVERSATION_GROUPS = ["Today", "Yesterday", "This Week"] as const;

const CANNED_RESPONSES: Record<string, string> = {
  default: `I've analyzed your query. Based on threat intelligence data and current security posture:

**Assessment:**
Your query relates to a known attack pattern in the MITRE ATT&CK framework. This requires immediate attention based on current threat landscape.

**Recommended Actions:**
1. Review affected systems immediately
2. Apply available patches and mitigations
3. Enable enhanced monitoring for the next 72 hours
4. Update incident response procedures

**Risk Level:** High — Action required within 24 hours

\`\`\`bash
# Run diagnostic check
cyberguard-cli scan --target affected-systems --mode deep
\`\`\`

Let me know if you need more specific analysis on any aspect of this finding.`,
};

// ═══════════════════════════════════════════════════════════
// MESSAGE FORMATTER
// ═══════════════════════════════════════════════════════════
function formatMessage(content: string) {
  const parts: React.ReactNode[] = [];
  let key = 0;

  // Split by code blocks first
  const codeBlockRegex = /```(\w*)\n([\s\S]*?)```/g;
  let lastIndex = 0;
  let match;

  while ((match = codeBlockRegex.exec(content)) !== null) {
    // Text before code block
    if (match.index > lastIndex) {
      const textPart = content.slice(lastIndex, match.index);
      parts.push(
        <FormattedText key={key++} text={textPart} />
      );
    }

    // Code block
    const lang = match[1] || "text";
    const code = match[2].trim();
    parts.push(
      <CodeBlock key={key++} lang={lang} code={code} />
    );

    lastIndex = match.index + match[0].length;
  }

  // Remaining text
  if (lastIndex < content.length) {
    parts.push(
      <FormattedText key={key++} text={content.slice(lastIndex)} />
    );
  }

  return <div className="space-y-3">{parts}</div>;
}

function ConversationSidebar({
  activeConversation,
  convSearch,
  filteredConvs,
  onActiveConversationChange,
  onClearMessages,
  onSearchChange,
}: ConversationSidebarProps) {
  return (
    <div
      className="flex flex-col h-full"
      style={{
        background: "rgba(13,13,20,0.95)",
        borderRight: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      {/* Header */}
      <div className="px-4 py-4 border-b border-white/[0.06]">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold text-white">Conversations</h2>
          <button
            id="new-chat-btn"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-neon-green/10 border border-neon-green/20 text-neon-green text-[11px] font-semibold hover:bg-neon-green/15 transition-colors"
          >
            <Plus size={12} />
            New Chat
          </button>
        </div>
        {/* Search */}
        <div className="flex items-center gap-2 bg-white/[0.04] border border-white/[0.07] rounded-lg px-3 py-2">
          <Search size={13} className="text-white/25" />
          <input
            value={convSearch}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search conversations..."
            className="bg-transparent text-xs text-white placeholder:text-white/25 outline-none w-full"
          />
        </div>
      </div>

      {/* Conversation list */}
      <div className="flex-1 overflow-y-auto p-3 space-y-1">
        {CONVERSATION_GROUPS.map((group) => {
          const items = filteredConvs.filter((c) => c.group === group);
          if (!items.length) return null;
          return (
            <div key={group}>
              <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest px-2 py-2">
                {group}
              </p>
              {items.map((conv) => (
                <button
                  key={conv.id}
                  id={`conv-${conv.id}`}
                  onClick={() => onActiveConversationChange(conv.id)}
                  className={cn(
                    "w-full text-left px-3 py-2.5 rounded-xl transition-all group",
                    activeConversation === conv.id
                      ? "bg-neon-green/8 border border-neon-green/15"
                      : "hover:bg-white/[0.04] border border-transparent"
                  )}
                >
                  <div className="flex items-center gap-2 mb-0.5">
                    <MessageSquare
                      size={11}
                      className={cn(
                        activeConversation === conv.id
                          ? "text-neon-green"
                          : "text-white/25"
                      )}
                    />
                    <p
                      className={cn(
                        "text-xs font-semibold truncate flex-1",
                        activeConversation === conv.id
                          ? "text-neon-green"
                          : "text-white/70"
                      )}
                    >
                      {conv.title}
                    </p>
                    <span className="text-[9px] text-white/20 flex-shrink-0">
                      {conv.timestamp}
                    </span>
                  </div>
                  <p className="text-[10px] text-white/30 truncate ml-4">
                    {conv.lastMessage}
                  </p>
                </button>
              ))}
            </div>
          );
        })}
      </div>

      {/* Clear All */}
      <div className="p-3 border-t border-white/[0.06]">
        <button
          onClick={onClearMessages}
          className="w-full flex items-center justify-center gap-2 py-2 rounded-xl text-white/30 hover:text-red-400 hover:bg-red-500/5 transition-colors text-xs font-medium border border-white/[0.05] hover:border-red-500/20"
        >
          <Trash2 size={13} />
          Clear All Conversations
        </button>
      </div>
    </div>
  );
}

function FormattedText({ text }: { text: string }) {
  const paragraphs = text.split("\n\n").filter(Boolean);

  return (
    <>
      {paragraphs.map((para, i) => {
        const lines = para.split("\n");
        const elements: React.ReactNode[] = [];

        lines.forEach((line, j) => {
          // Numbered list
          if (/^\d+\.\s/.test(line)) {
            elements.push(
              <div key={j} className="flex gap-2 ml-2">
                <span className="text-neon-green font-bold text-xs flex-shrink-0 mt-0.5">
                  {line.match(/^\d+/)?.[0]}.
                </span>
                <span className="text-sm text-white/75">
                  {renderInline(line.replace(/^\d+\.\s/, ""))}
                </span>
              </div>
            );
          }
          // Bullet list
          else if (/^[-•]\s/.test(line)) {
            elements.push(
              <div key={j} className="flex gap-2 ml-2">
                <span className="text-neon-green text-xs flex-shrink-0 mt-1">
                  ▸
                </span>
                <span className="text-sm text-white/75">
                  {renderInline(line.replace(/^[-•]\s/, ""))}
                </span>
              </div>
            );
          }
          // Normal line
          else if (line.trim()) {
            elements.push(
              <p key={j} className="text-sm text-white/80 leading-relaxed">
                {renderInline(line)}
              </p>
            );
          }
        });

        return (
          <div key={i} className="space-y-1">
            {elements}
          </div>
        );
      })}
    </>
  );
}

function renderInline(text: string): React.ReactNode {
  // Bold
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-bold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

function CodeBlock({ lang, code }: { lang: string; code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-xl overflow-hidden border border-white/[0.08]">
      <div className="flex items-center justify-between px-4 py-2 bg-white/[0.04] border-b border-white/[0.06]">
        <span className="text-[10px] font-bold text-white/30 uppercase tracking-wider">
          {lang || "code"}
        </span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-[10px] font-medium text-white/40 hover:text-white transition-colors"
        >
          {copied ? (
            <>
              <Check size={11} className="text-neon-green" />
              <span className="text-neon-green">Copied</span>
            </>
          ) : (
            <>
              <Copy size={11} />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-[12px] leading-relaxed font-mono text-white/80 bg-[#0a0a14]">
        <code>{code}</code>
      </pre>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// TYPING INDICATOR
// ═══════════════════════════════════════════════════════════
function TypingIndicator() {
  return (
    <div className="flex gap-3 items-start">
      <div className="w-8 h-8 rounded-xl bg-neon-green/10 border border-neon-green/20 flex items-center justify-center flex-shrink-0">
        <Bot size={16} className="text-neon-green" />
      </div>
      <div
        className="px-4 py-3 rounded-2xl rounded-tl-sm"
        style={{
          background: "rgba(17,17,28,0.8)",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div className="flex items-center gap-1.5 h-5">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 0.7,
                repeat: Infinity,
                delay: i * 0.15,
                ease: "easeInOut",
              }}
              className="w-2 h-2 rounded-full bg-neon-green/50"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// PAGE COMPONENT
// ═══════════════════════════════════════════════════════════
export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [activeConversation, setActiveConversation] = useState("1");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [convSearch, setConvSearch] = useState("");

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed || isTyping) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: trimmed,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Reset textarea height
    if (textareaRef.current) textareaRef.current.style.height = "auto";

    setTimeout(() => {
      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: CANNED_RESPONSES.default,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 2000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleTextareaInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    e.target.style.height = "auto";
    e.target.style.height = Math.min(e.target.scrollHeight, 160) + "px";
  };

  const handleCopyMessage = (id: string, content: string) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const clearMessages = () => {
    setMessages([]);
  };

  const filteredConvs = CONVERSATIONS.filter((c) =>
    c.title.toLowerCase().includes(convSearch.toLowerCase())
  );

  const formatTime = (date: Date) => {
    const hours = date.getHours().toString().padStart(2, "0");
    const minutes = date.getMinutes().toString().padStart(2, "0");
    return `${hours}:${minutes}`;
  };

  // ─── Main render ─────────────────────────────────────────
  return (
    <DashboardLayout>
      {/* Full-height container, negate DashboardLayout's padding */}
      <div
        className="flex h-[calc(100vh-64px)] -m-4 md:-m-6 lg:-m-8 overflow-hidden"
        style={{ background: "rgba(10,10,18,0.6)" }}
      >
        {/* Conversation Sidebar — desktop */}
        <div className="hidden lg:flex flex-col w-64 flex-shrink-0">
          <ConversationSidebar
            activeConversation={activeConversation}
            convSearch={convSearch}
            filteredConvs={filteredConvs}
            onActiveConversationChange={setActiveConversation}
            onClearMessages={clearMessages}
            onSearchChange={setConvSearch}
          />
        </div>

        {/* Mobile sidebar overlay */}
        <AnimatePresence>
          {sidebarOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSidebarOpen(false)}
                className="fixed inset-0 bg-black/60 z-40 lg:hidden"
              />
              <motion.div
                initial={{ x: -280 }}
                animate={{ x: 0 }}
                exit={{ x: -280 }}
                transition={{ type: "spring", damping: 28, stiffness: 280 }}
                className="fixed left-0 top-0 h-full w-64 z-50 lg:hidden"
              >
                <div className="absolute top-3 right-3 z-10">
                  <button
                    onClick={() => setSidebarOpen(false)}
                    className="p-1.5 rounded-lg bg-white/5 text-white/40 hover:text-white transition-colors"
                  >
                    <X size={14} />
                  </button>
                </div>
                <ConversationSidebar
                  activeConversation={activeConversation}
                  convSearch={convSearch}
                  filteredConvs={filteredConvs}
                  onActiveConversationChange={setActiveConversation}
                  onClearMessages={clearMessages}
                  onSearchChange={setConvSearch}
                />
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Main Chat Area */}
        <div className="flex flex-col flex-1 min-w-0">
          {/* Chat Header */}
          <div
            className="flex items-center gap-3 px-4 md:px-6 py-3 border-b"
            style={{
              borderColor: "rgba(255,255,255,0.06)",
              background: "rgba(13,13,20,0.8)",
              backdropFilter: "blur(12px)",
            }}
          >
            {/* Mobile sidebar toggle */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/5 transition-colors"
            >
              <MessageSquare size={16} />
            </button>

            <div className="flex items-center gap-2 flex-1 min-w-0">
              <div className="w-7 h-7 rounded-lg bg-neon-green/10 border border-neon-green/20 flex items-center justify-center">
                <Bot size={14} className="text-neon-green" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-white truncate">
                  CVE-2024-3400 Analysis
                </p>
              </div>
              {/* Model badge */}
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan/8 border border-cyan/20 ml-2">
                <Cpu size={10} className="text-cyan" />
                <span className="text-[10px] font-semibold text-cyan">
                  Gemini 1.5 Pro
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-1">
              <button
                onClick={clearMessages}
                className="p-2 rounded-lg text-white/30 hover:text-white hover:bg-white/5 transition-colors"
                title="Clear chat"
              >
                <Trash2 size={15} />
              </button>
              <button
                className="p-2 rounded-lg text-white/30 hover:text-white hover:bg-white/5 transition-colors"
                title="Export"
              >
                <Download size={15} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 md:px-6 py-6 space-y-6">
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className={cn(
                    "flex gap-3",
                    msg.role === "user" ? "flex-row-reverse" : "flex-row"
                  )}
                >
                  {/* Avatar */}
                  {msg.role === "assistant" ? (
                    <div className="w-8 h-8 rounded-xl bg-neon-green/10 border border-neon-green/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Bot size={16} className="text-neon-green" />
                    </div>
                  ) : (
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-neon-green/30 to-cyan/20 border border-neon-green/25 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <User size={14} className="text-neon-green" />
                    </div>
                  )}

                  {/* Bubble */}
                  <div
                    className={cn(
                      "max-w-[75%] lg:max-w-[70%]",
                      msg.role === "user" ? "items-end" : "items-start",
                      "flex flex-col gap-2"
                    )}
                  >
                    {msg.role === "user" ? (
                      <div
                        className="px-4 py-3 rounded-2xl rounded-tr-sm text-sm text-white/90"
                        style={{
                          background:
                            "linear-gradient(135deg, rgba(0,255,65,0.12) 0%, rgba(0,212,255,0.08) 100%)",
                          border: "1px solid rgba(0,255,65,0.15)",
                        }}
                      >
                        {msg.content}
                      </div>
                    ) : (
                      <div
                        className="px-5 py-4 rounded-2xl rounded-tl-sm"
                        style={{
                          background: "rgba(17,17,28,0.85)",
                          border: "1px solid rgba(255,255,255,0.08)",
                          boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
                        }}
                      >
                        {formatMessage(msg.content)}
                      </div>
                    )}

                    {/* Timestamp + action buttons */}
                    <div
                      className={cn(
                        "flex items-center gap-2",
                        msg.role === "user" ? "flex-row-reverse" : "flex-row"
                      )}
                    >
                      <span className="text-[10px] text-white/20">
                        {formatTime(msg.timestamp)}
                      </span>
                      {msg.role === "assistant" && (
                        <>
                          <button
                            onClick={() =>
                              handleCopyMessage(msg.id, msg.content)
                            }
                            className="flex items-center gap-1 text-[10px] text-white/25 hover:text-white/60 transition-colors"
                          >
                            {copiedId === msg.id ? (
                              <Check size={11} className="text-neon-green" />
                            ) : (
                              <Copy size={11} />
                            )}
                            {copiedId === msg.id ? "Copied" : "Copy"}
                          </button>
                          <button className="flex items-center gap-1 text-[10px] text-white/25 hover:text-white/60 transition-colors">
                            <RefreshCw size={11} />
                            Regenerate
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing indicator */}
            <AnimatePresence>
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                >
                  <TypingIndicator />
                </motion.div>
              )}
            </AnimatePresence>

            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div
            className="px-4 md:px-6 py-4 border-t"
            style={{
              borderColor: "rgba(255,255,255,0.06)",
              background: "rgba(10,10,18,0.9)",
              backdropFilter: "blur(12px)",
            }}
          >
            <div
              className="flex gap-3 items-end rounded-2xl p-2"
              style={{
                background: "rgba(17,17,28,0.8)",
                border: "1px solid rgba(255,255,255,0.09)",
                boxShadow: "0 0 0 0 transparent",
              }}
            >
              <textarea
                ref={textareaRef}
                id="chat-input"
                value={input}
                onChange={handleTextareaInput}
                onKeyDown={handleKeyDown}
                rows={1}
                placeholder="Ask about threats, CVEs, network security, incident response..."
                className="flex-1 bg-transparent text-sm text-white placeholder:text-white/25 outline-none resize-none py-2 px-2 leading-relaxed"
                style={{ maxHeight: 160 }}
              />
              {/* Character count */}
              {input.length > 0 && (
                <span className="text-[10px] text-white/20 self-center flex-shrink-0 pb-2">
                  {input.length}
                </span>
              )}
              {/* Send button */}
              <motion.button
                id="send-btn"
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                whileHover={input.trim() ? { scale: 1.05 } : {}}
                whileTap={input.trim() ? { scale: 0.95 } : {}}
                className={cn(
                  "w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-200",
                  input.trim() && !isTyping
                    ? "bg-neon-green text-black shadow-[0_0_16px_rgba(0,255,65,0.4)]"
                    : "bg-white/[0.06] text-white/20 cursor-not-allowed"
                )}
              >
                <Send size={15} />
              </motion.button>
            </div>

            {/* Disclaimer */}
            <p className="text-center text-[10px] text-white/20 mt-2.5">
              AI may make errors. Verify all security findings independently.
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
