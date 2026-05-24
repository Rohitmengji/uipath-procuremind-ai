"use client";

import { Header } from "@/components/layout/header";
import { motion } from "framer-motion";
import { mockAnalytics } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/analytics";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Area,
  AreaChart,
  Legend,
} from "recharts";
import { TrendingUp, DollarSign, Zap, Clock } from "lucide-react";

const COLORS = ["#FA4616", "#1B365D", "#00B4D8", "#10B981", "#F59E0B", "#8B5CF6"];

export default function AnalyticsPage() {
  const data = mockAnalytics;

  return (
    <>
      <Header title="Analytics" subtitle="Procurement Performance Insights" />
      <div className="p-8">
        {/* Top KPIs */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-gradient-to-br from-[#FA4616] to-[#e03d12] rounded-xl p-5 text-white shadow-lg">
            <TrendingUp className="w-6 h-6 mb-2 opacity-80" />
            <p className="text-3xl font-bold">{data.automationRate}%</p>
            <p className="text-sm opacity-80">Automation Rate</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="bg-gradient-to-br from-[#1B365D] to-[#0F172A] rounded-xl p-5 text-white shadow-lg">
            <DollarSign className="w-6 h-6 mb-2 opacity-80" />
            <p className="text-3xl font-bold">{formatCurrency(data.costSavings)}</p>
            <p className="text-sm opacity-80">Cost Savings</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-gradient-to-br from-[#10B981] to-[#059669] rounded-xl p-5 text-white shadow-lg">
            <Zap className="w-6 h-6 mb-2 opacity-80" />
            <p className="text-3xl font-bold">{data.totalRequests}</p>
            <p className="text-sm opacity-80">Total Requests</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="bg-gradient-to-br from-[#00B4D8] to-[#0891B2] rounded-xl p-5 text-white shadow-lg">
            <Clock className="w-6 h-6 mb-2 opacity-80" />
            <p className="text-3xl font-bold">{data.avgProcessingTime}h</p>
            <p className="text-sm opacity-80">Avg Processing Time</p>
          </motion.div>
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-2 gap-6 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl border border-[#E2E8F0] p-6 shadow-sm"
          >
            <h3 className="text-sm font-semibold text-[#0F172A] mb-4">Monthly Request Trend</h3>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={data.monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#64748B" }} />
                <YAxis tick={{ fontSize: 11, fill: "#64748B" }} />
                <Tooltip
                  contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #E2E8F0" }}
                />
                <Area type="monotone" dataKey="requests" stroke="#1B365D" fill="#1B365D" fillOpacity={0.1} strokeWidth={2} />
                <Area type="monotone" dataKey="automated" stroke="#FA4616" fill="#FA4616" fillOpacity={0.1} strokeWidth={2} />
                <Area type="monotone" dataKey="exceptions" stroke="#EF4444" fill="#EF4444" fillOpacity={0.1} strokeWidth={2} />
                <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="bg-white rounded-xl border border-[#E2E8F0] p-6 shadow-sm"
          >
            <h3 className="text-sm font-semibold text-[#0F172A] mb-4">Category Breakdown</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={data.categoryBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={3}
                  dataKey="amount"
                  nameKey="category"
                >
                  {data.categoryBreakdown.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => formatCurrency(Number(value))}
                  contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #E2E8F0" }}
                />
                <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl border border-[#E2E8F0] p-6 shadow-sm"
          >
            <h3 className="text-sm font-semibold text-[#0F172A] mb-4">Agent Performance</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={data.agentPerformance} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
                <XAxis type="number" domain={[95, 100]} tick={{ fontSize: 11, fill: "#64748B" }} />
                <YAxis type="category" dataKey="agent" tick={{ fontSize: 10, fill: "#64748B" }} width={140} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #E2E8F0" }} />
                <Bar dataKey="successRate" fill="#FA4616" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="bg-white rounded-xl border border-[#E2E8F0] p-6 shadow-sm"
          >
            <h3 className="text-sm font-semibold text-[#0F172A] mb-4">Automation vs Manual Processing</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={data.monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#64748B" }} />
                <YAxis tick={{ fontSize: 11, fill: "#64748B" }} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #E2E8F0" }} />
                <Bar dataKey="automated" fill="#10B981" radius={[4, 4, 0, 0]} barSize={24} name="Automated" />
                <Bar dataKey="requests" fill="#E2E8F0" radius={[4, 4, 0, 0]} barSize={24} name="Total" />
                <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </div>
    </>
  );
}
