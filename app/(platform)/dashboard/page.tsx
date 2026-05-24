"use client";

import { Header } from "@/components/layout/header";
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
import { mockRequests, mockAnalytics } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/analytics";

const kpis = [
  {
    title: "Total Requests",
    value: "342",
    change: "+12%",
    trend: "up",
    icon: FileText,
    color: "#FA4616",
  },
  {
    title: "Pending Approvals",
    value: "18",
    change: "-24%",
    trend: "down",
    icon: Clock,
    color: "#F59E0B",
  },
  {
    title: "AI Automation Rate",
    value: "72%",
    change: "+8%",
    trend: "up",
    icon: Bot,
    color: "#10B981",
  },
  {
    title: "Cost Savings",
    value: "$1.24M",
    change: "+18%",
    trend: "up",
    icon: DollarSign,
    color: "#00B4D8",
  },
  {
    title: "Exceptions",
    value: "23",
    change: "-31%",
    trend: "down",
    icon: AlertTriangle,
    color: "#EF4444",
  },
  {
    title: "Avg. Processing Time",
    value: "4.2h",
    change: "-45%",
    trend: "down",
    icon: TrendingUp,
    color: "#8B5CF6",
  },
];

export default function DashboardPage() {
  return (
    <>
      <Header title="Dashboard" subtitle="Enterprise Procurement Overview" />
      <div className="p-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {kpis.map((kpi, i) => (
            <motion.div
              key={kpi.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white rounded-xl p-5 border border-[#E2E8F0] shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-[#64748B] font-medium">{kpi.title}</p>
                  <p className="text-2xl font-bold text-[#0F172A] mt-1">{kpi.value}</p>
                </div>
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${kpi.color}15` }}
                >
                  <kpi.icon className="w-5 h-5" style={{ color: kpi.color }} />
                </div>
              </div>
              <div className="flex items-center gap-1 mt-3">
                {kpi.trend === "up" ? (
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#10B981]" />
                ) : (
                  <ArrowDownRight className="w-3.5 h-3.5 text-[#10B981]" />
                )}
                <span className="text-xs font-medium text-[#10B981]">{kpi.change}</span>
                <span className="text-xs text-[#94A3B8] ml-1">vs last month</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Recent Requests */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl border border-[#E2E8F0] shadow-sm"
        >
          <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
            <h2 className="font-semibold text-[#0F172A]">Recent Procurement Requests</h2>
            <span className="text-xs text-[#64748B] bg-[#F1F5F9] px-2 py-1 rounded-md">
              {mockRequests.length} active
            </span>
          </div>
          <div className="divide-y divide-[#E2E8F0]">
            {mockRequests.map((req) => (
              <div key={req.id} className="px-6 py-4 flex items-center justify-between hover:bg-[#F8FAFC] transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 rounded-full" style={{
                    backgroundColor: req.status === "approved" ? "#10B981" : req.status === "exception" ? "#EF4444" : req.status === "in-review" ? "#F59E0B" : "#64748B"
                  }} />
                  <div>
                    <p className="text-sm font-medium text-[#0F172A]">{req.title}</p>
                    <p className="text-xs text-[#64748B]">{req.requester} • {req.department}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-sm font-semibold text-[#0F172A]">{formatCurrency(req.amount)}</p>
                    <p className="text-xs text-[#64748B]">{req.workflowStage}</p>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                    req.status === "approved" ? "bg-[#10B981]/10 text-[#10B981]" :
                    req.status === "exception" ? "bg-[#EF4444]/10 text-[#EF4444]" :
                    req.status === "in-review" ? "bg-[#F59E0B]/10 text-[#F59E0B]" :
                    "bg-[#64748B]/10 text-[#64748B]"
                  }`}>
                    {req.status}
                  </span>
                  <div className="w-16">
                    <div className="flex items-center gap-1">
                      <div className="flex-1 h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden">
                        <div className="h-full bg-[#FA4616] rounded-full" style={{ width: `${req.aiScore}%` }} />
                      </div>
                      <span className="text-[10px] text-[#64748B]">{req.aiScore}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </>
  );
}
