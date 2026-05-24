"use client";

import { Header } from "@/components/layout/header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  FileText,
  Clock,
  Bot,
  DollarSign,
  AlertTriangle,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  Zap,
  Shield,
  CheckCircle2,
  XCircle,
  Timer,
  Play,
  RotateCcw,
} from "lucide-react";
import { mockRequests } from "@/lib/data/mock-data";
import { useDemoStore } from "@/lib/stores/demo-store";
import { formatCurrency, formatRelativeTime, cn } from "@/lib/utils";

const kpis = [
  { title: "Total Requests", value: "342", change: "+12%", positive: true, icon: FileText, color: "#FA4616" },
  { title: "Pending Approvals", value: "18", change: "-24%", positive: true, icon: Clock, color: "#F59E0B" },
  { title: "Automation Rate", value: "72%", change: "+8%", positive: true, icon: Bot, color: "#10B981" },
  { title: "Cost Savings", value: "$1.24M", change: "+18%", positive: true, icon: DollarSign, color: "#00B4D8" },
  { title: "Exceptions", value: "23", change: "-31%", positive: true, icon: AlertTriangle, color: "#EF4444" },
  { title: "Avg. Process Time", value: "4.2h", change: "-45%", positive: true, icon: TrendingUp, color: "#8B5CF6" },
] as const;

const slaMetrics = [
  { name: "Procurement Cycle", target: 48, current: 34, unit: "hours", status: "on-track" as const },
  { name: "Approval Response", target: 24, current: 18, unit: "hours", status: "on-track" as const },
  { name: "Vendor Matching", target: 4, current: 2.3, unit: "hours", status: "on-track" as const },
  { name: "Exception Resolution", target: 12, current: 10.8, unit: "hours", status: "at-risk" as const },
];

const statusConfig = {
  approved: { variant: "success" as const, label: "Approved" },
  "in-review": { variant: "warning" as const, label: "In Review" },
  pending: { variant: "default" as const, label: "Pending" },
  rejected: { variant: "danger" as const, label: "Rejected" },
  exception: { variant: "danger" as const, label: "Exception" },
  draft: { variant: "default" as const, label: "Draft" },
};

const eventIcons: Record<string, typeof Activity> = {
  workflow_started: Play,
  workflow_completed: CheckCircle2,
  agent_task: Bot,
  approval_required: Clock,
  approval_granted: CheckCircle2,
  approval_rejected: XCircle,
  exception_detected: AlertTriangle,
  exception_resolved: Shield,
  escalation: ArrowUpRight,
  human_intervention: Activity,
  sla_warning: Timer,
  budget_alert: DollarSign,
  compliance_check: Shield,
};

const eventColors: Record<string, string> = {
  info: "#3B82F6",
  warning: "#F59E0B",
  critical: "#EF4444",
  success: "#10B981",
};

export default function DashboardPage() {
  const { events, triggerBudgetException, triggerComplianceFailure, triggerApprovalEscalation, triggerAiReroute, resetDemo, isPlaying } = useDemoStore();

  return (
    <>
      <Header title="Dashboard" subtitle="Enterprise Procurement Command Center" />
      <div className="p-4 sm:p-6 lg:p-8 space-y-6">
        {/* KPI Grid */}
        <section aria-labelledby="kpi-heading">
          <h2 id="kpi-heading" className="sr-only">Key Performance Indicators</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {kpis.map((kpi, i) => (
              <motion.div
                key={kpi.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04, duration: 0.3 }}
              >
                <Card className="h-full">
                  <CardContent className="p-4 sm:p-5">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <p className="text-xs font-medium text-[#64748B]">{kpi.title}</p>
                        <p className="text-xl sm:text-2xl font-bold text-[#0F172A]">{kpi.value}</p>
                      </div>
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                        style={{ backgroundColor: `${kpi.color}12` }}
                        aria-hidden="true"
                      >
                        <kpi.icon className="w-4.5 h-4.5" style={{ color: kpi.color }} />
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 mt-3" aria-label={`${kpi.change} compared to last month`}>
                      {kpi.positive ? (
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#10B981]" aria-hidden="true" />
                      ) : (
                        <ArrowDownRight className="w-3.5 h-3.5 text-[#EF4444]" aria-hidden="true" />
                      )}
                      <span className="text-xs font-medium text-[#10B981]">{kpi.change}</span>
                      <span className="text-[11px] text-[#94A3B8]">vs last month</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Activity Feed + Demo Triggers */}
          <div className="lg:col-span-2 space-y-6">
            {/* Demo Control Panel */}
            <motion.section
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              aria-labelledby="demo-triggers-heading"
            >
              <Card className="border-[#FA4616]/20 bg-gradient-to-r from-[#FA4616]/[0.02] to-transparent">
                <CardContent className="p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-[#FA4616]/10 flex items-center justify-center" aria-hidden="true">
                        <Zap className="w-3.5 h-3.5 text-[#FA4616]" />
                      </div>
                      <div>
                        <h2 id="demo-triggers-heading" className="text-xs font-semibold text-[#0F172A]">UiPath Orchestration Demo</h2>
                        <p className="text-[10px] text-[#64748B]">Simulate real-time Maestro BPMN scenarios</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" onClick={resetDemo} disabled={isPlaying}>
                      <RotateCcw className="w-3 h-3" /> Reset
                    </Button>
                  </div>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                    <button
                      onClick={triggerBudgetException}
                      disabled={isPlaying}
                      className="px-3 py-2.5 text-[11px] font-medium rounded-lg border border-[#EF4444]/30 bg-[#EF4444]/5 text-[#EF4444] hover:bg-[#EF4444]/10 transition-colors disabled:opacity-50 text-left"
                    >
                      <AlertTriangle className="w-3.5 h-3.5 mb-1" aria-hidden="true" />
                      <span className="block">Budget Exception</span>
                    </button>
                    <button
                      onClick={triggerComplianceFailure}
                      disabled={isPlaying}
                      className="px-3 py-2.5 text-[11px] font-medium rounded-lg border border-[#8B5CF6]/30 bg-[#8B5CF6]/5 text-[#8B5CF6] hover:bg-[#8B5CF6]/10 transition-colors disabled:opacity-50 text-left"
                    >
                      <Shield className="w-3.5 h-3.5 mb-1" aria-hidden="true" />
                      <span className="block">Compliance Failure</span>
                    </button>
                    <button
                      onClick={triggerApprovalEscalation}
                      disabled={isPlaying}
                      className="px-3 py-2.5 text-[11px] font-medium rounded-lg border border-[#F59E0B]/30 bg-[#F59E0B]/5 text-[#F59E0B] hover:bg-[#F59E0B]/10 transition-colors disabled:opacity-50 text-left"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5 mb-1" aria-hidden="true" />
                      <span className="block">Approval Escalation</span>
                    </button>
                    <button
                      onClick={triggerAiReroute}
                      disabled={isPlaying}
                      className="px-3 py-2.5 text-[11px] font-medium rounded-lg border border-[#00B4D8]/30 bg-[#00B4D8]/5 text-[#00B4D8] hover:bg-[#00B4D8]/10 transition-colors disabled:opacity-50 text-left"
                    >
                      <Bot className="w-3.5 h-3.5 mb-1" aria-hidden="true" />
                      <span className="block">AI Reroute</span>
                    </button>
                  </div>
                </CardContent>
              </Card>
            </motion.section>

            {/* Requests Table */}
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.3 }}
              aria-labelledby="requests-heading"
            >
              <Card>
                <div className="px-4 sm:px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
                  <h2 id="requests-heading" className="text-sm font-semibold text-[#0F172A]">
                    Recent Procurement Requests
                  </h2>
                  <Badge variant="outline">{mockRequests.length} active</Badge>
                </div>

                {/* Mobile card view */}
                <div className="sm:hidden divide-y divide-[#E2E8F0]">
                  {mockRequests.map((req) => {
                    const config = statusConfig[req.status];
                    return (
                      <div key={req.id} className="p-4 space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-sm font-medium text-[#0F172A]">{req.title}</p>
                            <p className="text-xs text-[#64748B]">{req.requester} · {req.department}</p>
                          </div>
                          <Badge variant={config.variant}>{config.label}</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold">{formatCurrency(req.amount)}</span>
                          <span className="text-[11px] text-[#64748B]">{req.workflowStage}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Desktop table */}
                <div className="hidden sm:block overflow-x-auto">
                  <table className="w-full" role="table" aria-label="Recent procurement requests">
                    <thead>
                      <tr className="border-b border-[#E2E8F0]">
                        <th scope="col" className="text-left text-[11px] font-medium text-[#64748B] uppercase tracking-wider px-6 py-3">Request</th>
                        <th scope="col" className="text-left text-[11px] font-medium text-[#64748B] uppercase tracking-wider px-4 py-3">Amount</th>
                        <th scope="col" className="text-left text-[11px] font-medium text-[#64748B] uppercase tracking-wider px-4 py-3">Stage</th>
                        <th scope="col" className="text-left text-[11px] font-medium text-[#64748B] uppercase tracking-wider px-4 py-3">Status</th>
                        <th scope="col" className="text-left text-[11px] font-medium text-[#64748B] uppercase tracking-wider px-4 py-3">AI Score</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0]">
                      {mockRequests.map((req) => {
                        const config = statusConfig[req.status];
                        return (
                          <tr key={req.id} className="hover:bg-[#F8FAFC] transition-colors">
                            <td className="px-6 py-3.5">
                              <div className="flex items-center gap-3">
                                <div
                                  className="w-2 h-2 rounded-full shrink-0"
                                  style={{ backgroundColor: req.status === "approved" ? "#10B981" : req.status === "exception" ? "#EF4444" : req.status === "in-review" ? "#F59E0B" : "#94A3B8" }}
                                  aria-hidden="true"
                                />
                                <div>
                                  <p className="text-sm font-medium text-[#0F172A]">{req.title}</p>
                                  <p className="text-xs text-[#64748B]">{req.requester} · {req.department}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3.5">
                              <span className="text-sm font-semibold text-[#0F172A]">{formatCurrency(req.amount)}</span>
                            </td>
                            <td className="px-4 py-3.5">
                              <span className="text-xs text-[#64748B]">{req.workflowStage}</span>
                            </td>
                            <td className="px-4 py-3.5">
                              <Badge variant={config.variant}>{config.label}</Badge>
                            </td>
                            <td className="px-4 py-3.5 w-28">
                              <div className="flex items-center gap-2">
                                <Progress value={req.aiScore} className="flex-1" />
                                <span className="text-[11px] text-[#64748B] font-mono w-6 text-right">{req.aiScore}</span>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </Card>
            </motion.section>
          </div>

          {/* Right: Activity Feed + SLA */}
          <div className="space-y-6">
            {/* SLA Compliance */}
            <motion.section
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              aria-labelledby="sla-heading"
            >
              <Card>
                <div className="px-4 py-3 border-b border-[#E2E8F0]">
                  <h2 id="sla-heading" className="text-xs font-semibold text-[#0F172A] flex items-center gap-2">
                    <Timer className="w-3.5 h-3.5 text-[#FA4616]" aria-hidden="true" />
                    SLA Compliance
                  </h2>
                </div>
                <CardContent className="p-4 space-y-3">
                  {slaMetrics.map((sla) => (
                    <div key={sla.name} className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] text-[#334155] font-medium">{sla.name}</span>
                        <Badge variant={sla.status === "on-track" ? "success" : sla.status === "at-risk" ? "warning" : "danger"} className="text-[9px] px-1.5 py-0">
                          {sla.status.replace("-", " ")}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <Progress value={(sla.current / sla.target) * 100} className="flex-1" />
                        <span className="text-[10px] text-[#64748B] font-mono w-16 text-right">{sla.current}/{sla.target}{sla.unit[0]}</span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.section>

            {/* Live Activity Feed */}
            <motion.section
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              aria-labelledby="activity-heading"
            >
              <Card>
                <div className="px-4 py-3 border-b border-[#E2E8F0] flex items-center justify-between">
                  <h2 id="activity-heading" className="text-xs font-semibold text-[#0F172A] flex items-center gap-2">
                    <Activity className="w-3.5 h-3.5 text-[#FA4616]" aria-hidden="true" />
                    Orchestration Activity
                  </h2>
                  <span className="flex items-center gap-1 text-[10px] text-[#10B981]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" aria-hidden="true" />
                    Live
                  </span>
                </div>
                <div className="divide-y divide-[#F1F5F9] max-h-[420px] overflow-y-auto" role="log" aria-live="polite" aria-label="Live orchestration events">
                  {events.slice(0, 10).map((event) => {
                    const Icon = eventIcons[event.type] || Activity;
                    const color = eventColors[event.severity];
                    return (
                      <div key={event.id} className="px-4 py-3 hover:bg-[#F8FAFC] transition-colors">
                        <div className="flex items-start gap-2.5">
                          <div
                            className="w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5"
                            style={{ backgroundColor: `${color}12` }}
                            aria-hidden="true"
                          >
                            <Icon className="w-3 h-3" style={{ color }} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[11px] font-medium text-[#0F172A] leading-tight">{event.title}</p>
                            <p className="text-[10px] text-[#64748B] mt-0.5 line-clamp-2">{event.description}</p>
                            <div className="flex items-center gap-2 mt-1">
                              {event.requestId && (
                                <span className="text-[9px] font-mono px-1.5 py-0.5 bg-[#F1F5F9] rounded text-[#64748B]">{event.requestId}</span>
                              )}
                              <span className="text-[9px] text-[#94A3B8]">{formatRelativeTime(event.timestamp)}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </motion.section>
          </div>
        </div>
      </div>
    </>
  );
}
