"use client";

import { Header } from "@/components/layout/header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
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
} from "lucide-react";
import { mockRequests, mockAnalytics } from "@/lib/data/mock-data";
import { formatCurrency, formatRelativeTime } from "@/lib/utils";
import type { Metadata } from "next";

const kpis = [
  { title: "Total Requests", value: "342", change: "+12%", positive: true, icon: FileText, color: "#FA4616" },
  { title: "Pending Approvals", value: "18", change: "-24%", positive: true, icon: Clock, color: "#F59E0B" },
  { title: "Automation Rate", value: "72%", change: "+8%", positive: true, icon: Bot, color: "#10B981" },
  { title: "Cost Savings", value: "$1.24M", change: "+18%", positive: true, icon: DollarSign, color: "#00B4D8" },
  { title: "Exceptions", value: "23", change: "-31%", positive: true, icon: AlertTriangle, color: "#EF4444" },
  { title: "Avg. Process Time", value: "4.2h", change: "-45%", positive: true, icon: TrendingUp, color: "#8B5CF6" },
] as const;

const statusConfig = {
  approved: { variant: "success" as const, label: "Approved" },
  "in-review": { variant: "warning" as const, label: "In Review" },
  pending: { variant: "default" as const, label: "Pending" },
  rejected: { variant: "danger" as const, label: "Rejected" },
  exception: { variant: "danger" as const, label: "Exception" },
  draft: { variant: "default" as const, label: "Draft" },
};

export default function DashboardPage() {
  return (
    <>
      <Header title="Dashboard" subtitle="Enterprise Procurement Overview" />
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

        {/* Recent Requests */}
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

            {/* Desktop table view */}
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
    </>
  );
}
