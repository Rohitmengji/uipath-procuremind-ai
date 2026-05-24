"use client";

import { Header } from "@/components/layout/header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { mockAgents } from "@/lib/data/mock-data";
import { Bot, Activity, CheckCircle2, XCircle, Clock, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

const statusColors = {
  active: { dot: "bg-[#10B981]", badge: "success" as const, bg: "bg-[#10B981]/10" },
  processing: { dot: "bg-[#FA4616] animate-pulse", badge: "primary" as const, bg: "bg-[#FA4616]/10" },
  idle: { dot: "bg-[#94A3B8]", badge: "default" as const, bg: "bg-[#94A3B8]/10" },
  error: { dot: "bg-[#EF4444]", badge: "danger" as const, bg: "bg-[#EF4444]/10" },
};

export default function AgentsPage() {
  const activeCount = mockAgents.filter((a) => a.status === "active" || a.status === "processing").length;
  const totalTasks = mockAgents.reduce((acc, a) => acc + a.tasksCompleted, 0);
  const failedTasks = mockAgents.reduce((acc, a) => acc + a.tasksFailed, 0);
  const avgTime = (mockAgents.reduce((acc, a) => acc + a.avgResponseTime, 0) / mockAgents.length).toFixed(1);

  return (
    <>
      <Header title="Agent Monitoring" subtitle="AI Agent Status & Performance" />
      <div className="p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Summary */}
        <section aria-labelledby="agent-summary-heading">
          <h2 id="agent-summary-heading" className="sr-only">Agent Summary</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Active Agents", value: activeCount, icon: Activity, color: "#10B981" },
              { label: "Tasks Completed", value: totalTasks.toLocaleString(), icon: CheckCircle2, color: "#FA4616" },
              { label: "Failed Tasks", value: failedTasks, icon: XCircle, color: "#EF4444" },
              { label: "Avg Response", value: `${avgTime}s`, icon: Clock, color: "#00B4D8" },
            ].map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                <Card>
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${stat.color}12` }} aria-hidden="true">
                      <stat.icon className="w-4.5 h-4.5" style={{ color: stat.color }} />
                    </div>
                    <div>
                      <p className="text-lg sm:text-xl font-bold text-[#0F172A]">{stat.value}</p>
                      <p className="text-[11px] text-[#64748B]">{stat.label}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Agent Cards */}
        <section aria-labelledby="agent-list-heading">
          <h2 id="agent-list-heading" className="sr-only">AI Agents</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {mockAgents.map((agent, i) => {
              const sc = statusColors[agent.status];
              const successRate = ((agent.tasksCompleted / (agent.tasksCompleted + agent.tasksFailed)) * 100).toFixed(1);
              return (
                <motion.div
                  key={agent.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.04 }}
                >
                  <Card className="h-full flex flex-col">
                    <CardContent className="p-4 sm:p-5 flex-1 flex flex-col">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className={cn("w-9 h-9 rounded-lg flex items-center justify-center", sc.bg)} aria-hidden="true">
                            <Bot className="w-4.5 h-4.5" style={{ color: sc.dot.includes("10B981") ? "#10B981" : sc.dot.includes("FA4616") ? "#FA4616" : sc.dot.includes("EF4444") ? "#EF4444" : "#94A3B8" }} />
                          </div>
                          <div>
                            <h3 className="text-sm font-semibold text-[#0F172A]">{agent.name}</h3>
                            <p className="text-[10px] text-[#64748B] uppercase tracking-wider">{agent.type.replace(/-/g, " ")}</p>
                          </div>
                        </div>
                        <Badge variant={sc.badge}>
                          <span className={cn("w-1.5 h-1.5 rounded-full mr-1", sc.dot)} aria-hidden="true" />
                          {agent.status}
                        </Badge>
                      </div>

                      {/* Current task */}
                      {agent.currentTask && (
                        <div className="mb-4 px-3 py-2 bg-[#F8FAFC] rounded-lg border border-[#E2E8F0]">
                          <p className="text-[10px] text-[#64748B] uppercase tracking-wider mb-0.5">Current Task</p>
                          <p className="text-xs text-[#0F172A] font-medium">{agent.currentTask}</p>
                        </div>
                      )}

                      {/* Stats */}
                      <div className="grid grid-cols-3 gap-2 mt-auto">
                        <div className="text-center">
                          <p className="text-base font-bold text-[#0F172A]">{agent.tasksCompleted.toLocaleString()}</p>
                          <p className="text-[10px] text-[#64748B]">Completed</p>
                        </div>
                        <div className="text-center">
                          <p className="text-base font-bold text-[#0F172A]">{agent.avgResponseTime}s</p>
                          <p className="text-[10px] text-[#64748B]">Avg Time</p>
                        </div>
                        <div className="text-center">
                          <p className="text-base font-bold text-[#10B981]">{agent.uptime}%</p>
                          <p className="text-[10px] text-[#64748B]">Uptime</p>
                        </div>
                      </div>

                      {/* Footer */}
                      <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex items-center justify-between">
                        <span className="text-[11px] text-[#64748B]">Success: {successRate}% · Queue: {agent.queue}</span>
                        <Button variant="ghost" size="icon-sm" aria-label={`Restart ${agent.name}`}>
                          <RefreshCw className="w-3.5 h-3.5 text-[#64748B]" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}
