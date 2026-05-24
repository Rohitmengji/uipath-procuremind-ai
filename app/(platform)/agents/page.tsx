"use client";

import { Header } from "@/components/layout/header";
import { motion } from "framer-motion";
import { mockAgents } from "@/lib/mock-data";
import { Bot, Activity, CheckCircle2, XCircle, Clock, Cpu, RefreshCw } from "lucide-react";

export default function AgentsPage() {
  return (
    <>
      <Header title="Agent Monitoring" subtitle="AI Agent Status & Performance" />
      <div className="p-8">
        {/* Agent Overview */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl border border-[#E2E8F0] p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#10B981]/10 flex items-center justify-center">
                <Activity className="w-5 h-5 text-[#10B981]" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#0F172A]">{mockAgents.filter(a => a.status === "active" || a.status === "processing").length}</p>
                <p className="text-xs text-[#64748B]">Active Agents</p>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="bg-white rounded-xl border border-[#E2E8F0] p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#FA4616]/10 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-[#FA4616]" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#0F172A]">{mockAgents.reduce((acc, a) => acc + a.tasksCompleted, 0).toLocaleString()}</p>
                <p className="text-xs text-[#64748B]">Tasks Completed</p>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-xl border border-[#E2E8F0] p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#EF4444]/10 flex items-center justify-center">
                <XCircle className="w-5 h-5 text-[#EF4444]" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#0F172A]">{mockAgents.reduce((acc, a) => acc + a.tasksFailed, 0)}</p>
                <p className="text-xs text-[#64748B]">Failed Tasks</p>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="bg-white rounded-xl border border-[#E2E8F0] p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#00B4D8]/10 flex items-center justify-center">
                <Clock className="w-5 h-5 text-[#00B4D8]" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#0F172A]">{(mockAgents.reduce((acc, a) => acc + a.avgResponseTime, 0) / mockAgents.length).toFixed(1)}s</p>
                <p className="text-xs text-[#64748B]">Avg Response Time</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Agent Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockAgents.map((agent, i) => (
            <motion.div
              key={agent.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              className="bg-white rounded-xl border border-[#E2E8F0] p-5 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    agent.status === "active" ? "bg-[#10B981]/10" :
                    agent.status === "processing" ? "bg-[#FA4616]/10" :
                    agent.status === "error" ? "bg-[#EF4444]/10" :
                    "bg-[#64748B]/10"
                  }`}>
                    <Bot className={`w-5 h-5 ${
                      agent.status === "active" ? "text-[#10B981]" :
                      agent.status === "processing" ? "text-[#FA4616]" :
                      agent.status === "error" ? "text-[#EF4444]" :
                      "text-[#64748B]"
                    }`} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#0F172A]">{agent.name}</h3>
                    <p className="text-[10px] text-[#64748B] uppercase tracking-wide">{agent.type.replace(/-/g, " ")}</p>
                  </div>
                </div>
                <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium ${
                  agent.status === "active" ? "bg-[#10B981]/10 text-[#10B981]" :
                  agent.status === "processing" ? "bg-[#FA4616]/10 text-[#FA4616]" :
                  agent.status === "error" ? "bg-[#EF4444]/10 text-[#EF4444]" :
                  "bg-[#64748B]/10 text-[#64748B]"
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    agent.status === "active" ? "bg-[#10B981]" :
                    agent.status === "processing" ? "bg-[#FA4616] animate-pulse" :
                    agent.status === "error" ? "bg-[#EF4444]" :
                    "bg-[#64748B]"
                  }`} />
                  {agent.status}
                </span>
              </div>

              {agent.currentTask && (
                <div className="mb-4 px-3 py-2 bg-[#F8FAFC] rounded-lg border border-[#E2E8F0]">
                  <p className="text-[10px] text-[#64748B] uppercase tracking-wide mb-0.5">Current Task</p>
                  <p className="text-xs text-[#0F172A] font-medium">{agent.currentTask}</p>
                </div>
              )}

              <div className="grid grid-cols-3 gap-3">
                <div className="text-center">
                  <p className="text-lg font-bold text-[#0F172A]">{agent.tasksCompleted.toLocaleString()}</p>
                  <p className="text-[10px] text-[#64748B]">Completed</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-[#0F172A]">{agent.avgResponseTime}s</p>
                  <p className="text-[10px] text-[#64748B]">Avg Time</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-[#10B981]">{agent.uptime}%</p>
                  <p className="text-[10px] text-[#64748B]">Uptime</p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex items-center justify-between">
                <span className="text-[10px] text-[#64748B]">
                  Success Rate: {((agent.tasksCompleted / (agent.tasksCompleted + agent.tasksFailed)) * 100).toFixed(1)}%
                </span>
                <button className="p-1.5 rounded-md hover:bg-[#F1F5F9] transition-colors">
                  <RefreshCw className="w-3.5 h-3.5 text-[#64748B]" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
}
