"use client";

import { useState, useRef, useEffect } from "react";
import { Header } from "@/components/layout/header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Bot, User, Sparkles, TrendingUp, Shield, Truck, Star } from "lucide-react";
import { generateAiResponse, initialMessages } from "@/lib/data/ai-engine";
import { AI_MODE } from "@/lib/ai-config";
import type { AiMessage } from "@/lib/types";
import { cn, formatCurrency, generateId } from "@/lib/utils";
import { useReducedMotion } from "@/lib/hooks/use-media-query";

const suggestions = [
  "Purchase 50 Dell laptops for Q3 new hires",
  "AWS infrastructure upgrade — quarterly scaling",
  "Annual security audit and pen testing",
  "Renew Microsoft Enterprise Agreement",
];

export default function AiAssistantPage() {
  const [messages, setMessages] = useState<AiMessage[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: reducedMotion ? "auto" : "smooth" });
  }, [messages, isTyping, reducedMotion]);

  const handleSend = (text?: string) => {
    const content = text ?? input.trim();
    if (!content) return;

    const userMsg: AiMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    if (AI_MODE === "openai") {
      // Real OpenAI API call
      const history = messages
        .filter((m) => m.role !== "system")
        .map((m) => ({ role: m.role, content: m.content }));

      fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: content, history }),
      })
        .then((res) => res.json())
        .then((data) => {
          const aiMsg: AiMessage = {
            id: generateId(),
            role: "assistant",
            content: data.content ?? data.error ?? "Failed to get response.",
            timestamp: new Date().toISOString(),
          };
          setMessages((prev) => [...prev, aiMsg]);
        })
        .catch(() => {
          // Fallback to mock on network error
          const response = generateAiResponse(content);
          setMessages((prev) => [...prev, response]);
        })
        .finally(() => setIsTyping(false));
    } else {
      // Mock mode — deterministic local responses
      setTimeout(() => {
        const response = generateAiResponse(content);
        setMessages((prev) => [...prev, response]);
        setIsTyping(false);
      }, 1200);
    }
  };

  return (
    <>
      <Header title="AI Procurement Assistant" subtitle="Natural language procurement requests" />
      <div className="p-4 sm:p-6 lg:p-8 h-[calc(100vh-4rem)] flex flex-col lg:flex-row gap-4 lg:gap-6 min-h-0">
        {/* Chat */}
        <Card className="flex-1 flex flex-col min-h-0 overflow-hidden">
          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4"
            role="log"
            aria-label="AI conversation"
            aria-live="polite"
          >
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reducedMotion ? 0 : 0.2 }}
                  className={cn("flex gap-3", msg.role === "user" && "justify-end")}
                >
                  {msg.role !== "user" && (
                    <div className="w-7 h-7 rounded-lg bg-[#FA4616]/10 flex items-center justify-center shrink-0 mt-0.5" aria-hidden="true">
                      <Bot className="w-3.5 h-3.5 text-[#FA4616]" />
                    </div>
                  )}
                  <div className={cn("max-w-[85%] lg:max-w-[70%]", msg.role === "user" && "order-first")}>
                    <div
                      className={cn(
                        "px-3.5 py-2.5 rounded-xl text-sm leading-relaxed",
                        msg.role === "user" && "bg-[#1B365D] text-white rounded-br-sm",
                        msg.role === "system" && "bg-[#F1F5F9] text-[#64748B] italic text-xs",
                        msg.role === "assistant" && "bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F172A] rounded-bl-sm"
                      )}
                    >
                      {msg.content}
                    </div>

                    {/* Metadata Cards */}
                    {msg.metadata && msg.role === "assistant" && (
                      <div className="mt-2 space-y-2">
                        {msg.metadata.vendors && (
                          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-3">
                            <p className="text-[11px] font-semibold text-[#0F172A] mb-2 flex items-center gap-1">
                              <Truck className="w-3 h-3" aria-hidden="true" /> Vendor Recommendations
                            </p>
                            <div className="space-y-1.5">
                              {msg.metadata.vendors.map((v, i) => (
                                <div key={i} className="flex items-center justify-between text-[11px] gap-2 flex-wrap">
                                  <span className="font-medium text-[#334155] flex items-center gap-1">
                                    {v.name}
                                    {v.preferred && <Badge variant="success" className="text-[8px] px-1 py-0">Preferred</Badge>}
                                  </span>
                                  <div className="flex items-center gap-2 text-[#64748B]">
                                    <span>{formatCurrency(v.price)}/unit</span>
                                    <span className="flex items-center gap-0.5"><Star className="w-2.5 h-2.5 text-[#F59E0B] fill-[#F59E0B]" />{v.rating}</span>
                                    <span className="hidden sm:inline">{v.delivery}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {msg.metadata.budget && (
                          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-3">
                            <p className="text-[11px] font-semibold text-[#0F172A] mb-1.5 flex items-center gap-1">
                              <TrendingUp className="w-3 h-3" aria-hidden="true" /> Budget Analysis
                            </p>
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px]">
                              <span className="text-[#64748B]">Allocated: <strong className="text-[#0F172A]">{formatCurrency(msg.metadata.budget.allocated)}</strong></span>
                              <span className="text-[#64748B]">Remaining: <strong className={msg.metadata.budget.approved ? "text-[#10B981]" : "text-[#EF4444]"}>{formatCurrency(msg.metadata.budget.remaining)}</strong></span>
                              <Badge variant={msg.metadata.budget.approved ? "success" : "danger"}>
                                {msg.metadata.budget.approved ? "Within Budget" : "Over Budget"}
                              </Badge>
                            </div>
                          </div>
                        )}

                        {msg.metadata.risk && (
                          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-3">
                            <p className="text-[11px] font-semibold text-[#0F172A] mb-1.5 flex items-center gap-1">
                              <Shield className="w-3 h-3" aria-hidden="true" /> Risk Assessment
                            </p>
                            <div className="flex flex-wrap items-center gap-2 text-[11px]">
                              <Badge variant={msg.metadata.risk.level === "low" ? "success" : msg.metadata.risk.level === "medium" ? "warning" : "danger"}>
                                {msg.metadata.risk.level} risk
                              </Badge>
                              <span className="text-[#64748B]">Score: {msg.metadata.risk.score}/100</span>
                            </div>
                            {msg.metadata.risk.factors.length > 0 && (
                              <div className="flex flex-wrap gap-1 mt-1.5">
                                {msg.metadata.risk.factors.map((f, i) => (
                                  <span key={i} className="text-[9px] px-1.5 py-0.5 bg-[#E2E8F0] rounded-full text-[#64748B]">{f}</span>
                                ))}
                              </div>
                            )}
                          </div>
                        )}

                        {msg.metadata.workflow && (
                          <div className="bg-[#FA4616]/5 border border-[#FA4616]/20 rounded-lg p-3">
                            <p className="text-[11px] font-semibold text-[#FA4616] mb-1 flex items-center gap-1">
                              <Sparkles className="w-3 h-3" aria-hidden="true" /> Workflow Routing
                            </p>
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#64748B]">
                              <span>Stage: <strong className="text-[#0F172A]">{msg.metadata.workflow.stage}</strong></span>
                              <span>Next: <strong className="text-[#0F172A]">{msg.metadata.workflow.nextStep}</strong></span>
                              <span>ETA: <strong className="text-[#0F172A]">{msg.metadata.workflow.estimatedTime}</strong></span>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  {msg.role === "user" && (
                    <div className="w-7 h-7 rounded-lg bg-[#1B365D] flex items-center justify-center shrink-0 mt-0.5" aria-hidden="true">
                      <User className="w-3.5 h-3.5 text-white" />
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {isTyping && (
              <div className="flex gap-3" aria-label="AI is typing">
                <div className="w-7 h-7 rounded-lg bg-[#FA4616]/10 flex items-center justify-center" aria-hidden="true">
                  <Bot className="w-3.5 h-3.5 text-[#FA4616]" />
                </div>
                <div className="px-3.5 py-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl rounded-bl-sm">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-[#94A3B8] rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 bg-[#94A3B8] rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 bg-[#94A3B8] rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-3 sm:p-4 border-t border-[#E2E8F0] bg-[#F8FAFC]">
            <form
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              className="flex gap-2"
            >
              <label htmlFor="ai-input" className="sr-only">Describe your procurement need</label>
              <input
                id="ai-input"
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Describe your procurement need..."
                className="flex-1 px-3.5 py-2.5 bg-white border border-[#E2E8F0] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#FA4616]/20 focus:border-[#FA4616] transition-all"
                disabled={isTyping}
                autoComplete="off"
              />
              <Button type="submit" disabled={!input.trim() || isTyping} aria-label="Send message">
                <Send className="w-4 h-4" />
              </Button>
            </form>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => handleSend(s)}
                  disabled={isTyping}
                  className="text-[10px] px-2.5 py-1 bg-white border border-[#E2E8F0] rounded-full text-[#64748B] hover:border-[#FA4616] hover:text-[#FA4616] transition-colors disabled:opacity-50"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </Card>

        {/* Right panel — desktop only */}
        <aside className="hidden lg:block w-72 space-y-4" aria-label="AI capabilities and agent status">
          <Card>
            <CardContent className="p-4">
              <h3 className="text-xs font-semibold text-[#0F172A] mb-3">UiPath AI Capabilities</h3>
              <ul className="space-y-2.5">
                {[
                  { icon: "🏢", label: "Vendor Recommendation", confidence: "94%" },
                  { icon: "💰", label: "Budget Validation", confidence: "99.8%" },
                  { icon: "🛡️", label: "Risk Assessment", confidence: "97.6%" },
                  { icon: "📋", label: "Compliance Check", confidence: "98.9%" },
                  { icon: "🔄", label: "Maestro BPMN Routing", confidence: "—" },
                  { icon: "📊", label: "Cost Optimization", confidence: "91%" },
                ].map((cap) => (
                  <li key={cap.label} className="flex items-center justify-between text-[11px]">
                    <span className="flex items-center gap-2 text-[#64748B]">
                      <span aria-hidden="true">{cap.icon}</span>
                      <span>{cap.label}</span>
                    </span>
                    <span className="text-[10px] font-mono text-[#10B981] font-medium">{cap.confidence}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <h3 className="text-xs font-semibold text-[#0F172A] mb-3">Agent Orchestration</h3>
              <ul className="space-y-2">
                {[
                  { name: "Vendor Agent", status: "active", tasks: "1,247" },
                  { name: "Budget Agent", status: "processing", tasks: "2,891" },
                  { name: "Risk Agent", status: "active", tasks: "956" },
                  { name: "Compliance Agent", status: "idle", tasks: "734" },
                  { name: "Invoice Agent", status: "active", tasks: "3,421" },
                ].map((agent) => (
                  <li key={agent.name} className="flex items-center justify-between text-[11px]">
                    <span className="text-[#334155]">{agent.name}</span>
                    <span className="flex items-center gap-2">
                      <span className="text-[9px] text-[#94A3B8] font-mono">{agent.tasks}</span>
                      <span className="flex items-center gap-1">
                        <span
                          className={cn(
                            "w-1.5 h-1.5 rounded-full",
                            agent.status === "active" && "bg-[#10B981]",
                            agent.status === "processing" && "bg-[#FA4616] animate-pulse",
                            agent.status === "idle" && "bg-[#94A3B8]"
                          )}
                          aria-hidden="true"
                        />
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card className="border-[#FA4616]/20 bg-[#FA4616]/[0.02]">
            <CardContent className="p-4">
              <h3 className="text-xs font-semibold text-[#FA4616] mb-2">Powered by UiPath</h3>
              <ul className="space-y-1.5 text-[10px] text-[#64748B]">
                <li>• UiPath Maestro BPMN Engine</li>
                <li>• UiPath Orchestrator Coordination</li>
                <li>• UiPath Agent Builder Framework</li>
                <li>• Automation Cloud Execution</li>
              </ul>
            </CardContent>
          </Card>
        </aside>
      </div>
    </>
  );
}
