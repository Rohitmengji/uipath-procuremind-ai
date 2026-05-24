"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Bot, User, Sparkles, TrendingUp, Shield, Truck } from "lucide-react";
import { generateAiResponse, sampleConversation, AiMessage } from "@/lib/ai-engine";

export default function AiAssistantPage() {
  const [messages, setMessages] = useState<AiMessage[]>(sampleConversation);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg: AiMessage = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: input,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const response = generateAiResponse(input);
      setMessages((prev) => [...prev, response]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <>
      <Header title="AI Procurement Assistant" subtitle="Natural language procurement request creation" />
      <div className="p-8 h-[calc(100vh-73px)] flex flex-col">
        <div className="flex-1 flex gap-6 min-h-0">
          {/* Chat Area */}
          <div className="flex-1 flex flex-col bg-white rounded-xl border border-[#E2E8F0] shadow-sm overflow-hidden">
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              <AnimatePresence>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    {msg.role !== "user" && (
                      <div className="w-8 h-8 rounded-lg bg-[#FA4616]/10 flex items-center justify-center shrink-0">
                        <Bot className="w-4 h-4 text-[#FA4616]" />
                      </div>
                    )}
                    <div className={`max-w-[70%] ${msg.role === "user" ? "order-first" : ""}`}>
                      <div className={`px-4 py-3 rounded-xl text-sm leading-relaxed ${
                        msg.role === "user"
                          ? "bg-[#1B365D] text-white rounded-br-sm"
                          : msg.role === "system"
                          ? "bg-[#F1F5F9] text-[#64748B] italic"
                          : "bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F172A] rounded-bl-sm"
                      }`}>
                        {msg.content}
                      </div>

                      {/* AI Metadata Cards */}
                      {msg.metadata && msg.role === "assistant" && (
                        <div className="mt-3 space-y-2">
                          {msg.metadata.vendors && (
                            <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-3">
                              <p className="text-xs font-semibold text-[#0F172A] mb-2 flex items-center gap-1">
                                <Truck className="w-3 h-3" /> Vendor Recommendations
                              </p>
                              <div className="space-y-2">
                                {msg.metadata.vendors.map((v, i) => (
                                  <div key={i} className="flex items-center justify-between text-xs">
                                    <span className="font-medium text-[#334155]">{v.name}</span>
                                    <div className="flex items-center gap-3">
                                      <span className="text-[#64748B]">${v.price.toLocaleString()}/unit</span>
                                      <span className="text-[#F59E0B]">★ {v.rating}</span>
                                      <span className="text-[#64748B]">{v.delivery}</span>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {msg.metadata.budget && (
                            <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-3">
                              <p className="text-xs font-semibold text-[#0F172A] mb-2 flex items-center gap-1">
                                <TrendingUp className="w-3 h-3" /> Budget Analysis
                              </p>
                              <div className="flex items-center gap-4 text-xs">
                                <span className="text-[#64748B]">Allocated: <strong className="text-[#0F172A]">${msg.metadata.budget.allocated.toLocaleString()}</strong></span>
                                <span className="text-[#64748B]">Remaining: <strong className={msg.metadata.budget.approved ? "text-[#10B981]" : "text-[#EF4444]"}>${msg.metadata.budget.remaining.toLocaleString()}</strong></span>
                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${msg.metadata.budget.approved ? "bg-[#10B981]/10 text-[#10B981]" : "bg-[#EF4444]/10 text-[#EF4444]"}`}>
                                  {msg.metadata.budget.approved ? "Within Budget" : "Over Budget"}
                                </span>
                              </div>
                            </div>
                          )}

                          {msg.metadata.risk && (
                            <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-3">
                              <p className="text-xs font-semibold text-[#0F172A] mb-2 flex items-center gap-1">
                                <Shield className="w-3 h-3" /> Risk Assessment
                              </p>
                              <div className="flex items-center gap-3 text-xs">
                                <span className={`px-2 py-0.5 rounded-full font-medium ${
                                  msg.metadata.risk.level === "Low" ? "bg-[#10B981]/10 text-[#10B981]" :
                                  msg.metadata.risk.level === "Medium" ? "bg-[#F59E0B]/10 text-[#F59E0B]" :
                                  "bg-[#EF4444]/10 text-[#EF4444]"
                                }`}>
                                  {msg.metadata.risk.level} Risk
                                </span>
                                <span className="text-[#64748B]">Score: {msg.metadata.risk.score}/100</span>
                              </div>
                              {msg.metadata.risk.factors.length > 0 && (
                                <div className="flex flex-wrap gap-1 mt-2">
                                  {msg.metadata.risk.factors.map((f, i) => (
                                    <span key={i} className="text-[10px] px-2 py-0.5 bg-[#E2E8F0] rounded-full text-[#64748B]">{f}</span>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}

                          {msg.metadata.workflow && (
                            <div className="bg-[#FA4616]/5 border border-[#FA4616]/20 rounded-lg p-3">
                              <p className="text-xs font-semibold text-[#FA4616] mb-1 flex items-center gap-1">
                                <Sparkles className="w-3 h-3" /> Workflow Routing
                              </p>
                              <div className="flex items-center gap-4 text-xs text-[#64748B]">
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
                      <div className="w-8 h-8 rounded-lg bg-[#1B365D] flex items-center justify-center shrink-0">
                        <User className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex gap-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#FA4616]/10 flex items-center justify-center">
                    <Bot className="w-4 h-4 text-[#FA4616]" />
                  </div>
                  <div className="px-4 py-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl rounded-bl-sm">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-[#94A3B8] rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-2 h-2 bg-[#94A3B8] rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-2 h-2 bg-[#94A3B8] rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-[#E2E8F0] bg-[#F8FAFC]">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Describe your procurement need... e.g. 'Need 20 MacBooks for design team'"
                  className="flex-1 px-4 py-3 bg-white border border-[#E2E8F0] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#FA4616]/20 focus:border-[#FA4616]"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim()}
                  className="px-4 py-3 bg-[#FA4616] text-white rounded-lg hover:bg-[#e03d12] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              <div className="flex gap-2 mt-2">
                {["Purchase 50 laptops for new hires", "Need cloud infrastructure upgrade", "Annual software license renewal"].map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => setInput(suggestion)}
                    className="text-[10px] px-2.5 py-1 bg-white border border-[#E2E8F0] rounded-full text-[#64748B] hover:border-[#FA4616] hover:text-[#FA4616] transition-colors"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel - Quick Info */}
          <div className="w-72 space-y-4">
            <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-sm">
              <h3 className="text-sm font-semibold text-[#0F172A] mb-3">AI Capabilities</h3>
              <div className="space-y-2">
                {[
                  { icon: "🏢", label: "Vendor Recommendation" },
                  { icon: "💰", label: "Budget Validation" },
                  { icon: "🛡️", label: "Risk Assessment" },
                  { icon: "📋", label: "Compliance Check" },
                  { icon: "🔄", label: "Workflow Routing" },
                  { icon: "📊", label: "Cost Optimization" },
                ].map((cap) => (
                  <div key={cap.label} className="flex items-center gap-2 text-xs text-[#64748B]">
                    <span>{cap.icon}</span>
                    <span>{cap.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-sm">
              <h3 className="text-sm font-semibold text-[#0F172A] mb-3">Active Agents</h3>
              <div className="space-y-2">
                {[
                  { name: "Vendor Agent", status: "active" },
                  { name: "Budget Agent", status: "processing" },
                  { name: "Risk Agent", status: "active" },
                  { name: "Compliance Agent", status: "idle" },
                ].map((agent) => (
                  <div key={agent.name} className="flex items-center justify-between text-xs">
                    <span className="text-[#334155]">{agent.name}</span>
                    <span className={`flex items-center gap-1 ${
                      agent.status === "active" ? "text-[#10B981]" :
                      agent.status === "processing" ? "text-[#FA4616]" :
                      "text-[#64748B]"
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        agent.status === "active" ? "bg-[#10B981]" :
                        agent.status === "processing" ? "bg-[#FA4616] animate-pulse" :
                        "bg-[#64748B]"
                      }`} />
                      {agent.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
