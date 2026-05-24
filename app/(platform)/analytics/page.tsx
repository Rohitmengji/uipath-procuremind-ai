"use client";

import { Header } from "@/components/layout/header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { mockAnalytics } from "@/lib/data/mock-data";
import { formatCurrency } from "@/lib/utils";
import { TrendingUp, DollarSign, Zap, AlertTriangle, Clock, BarChart3 } from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from "recharts";

const PIE_COLORS = ["#1B365D", "#FA4616", "#00B4D8", "#10B981", "#F59E0B", "#8B5CF6"];

export default function AnalyticsPage() {
  const data = mockAnalytics;

  return (
    <>
      <Header title="Analytics" subtitle="Procurement Performance Insights" />
      <div className="p-4 sm:p-6 lg:p-8 space-y-6">
        {/* KPIs */}
        <section aria-labelledby="analytics-kpi-heading">
          <h2 id="analytics-kpi-heading" className="sr-only">Key Performance Indicators</h2>
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {[
              { label: "Total Requests", value: data.totalRequests.toLocaleString(), icon: BarChart3, color: "#1B365D" },
              { label: "Pending Approvals", value: data.pendingApprovals, icon: Clock, color: "#F59E0B" },
              { label: "Automation Rate", value: `${data.automationRate}%`, icon: Zap, color: "#FA4616" },
              { label: "Cost Savings", value: formatCurrency(data.costSavings), icon: DollarSign, color: "#10B981" },
              { label: "Exceptions", value: data.exceptionCount, icon: AlertTriangle, color: "#EF4444" },
              { label: "Avg Processing", value: `${data.avgProcessingTime}d`, icon: TrendingUp, color: "#00B4D8" },
            ].map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                <Card>
                  <CardContent className="p-3 sm:p-4 flex flex-col items-center text-center">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-2" style={{ backgroundColor: `${stat.color}12` }} aria-hidden="true">
                      <stat.icon className="w-4 h-4" style={{ color: stat.color }} />
                    </div>
                    <p className="text-base sm:text-lg font-bold text-[#0F172A]">{stat.value}</p>
                    <p className="text-[10px] text-[#64748B]">{stat.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Monthly Trend */}
          <section className="lg:col-span-2" aria-labelledby="monthly-trend-heading">
            <Card className="h-full">
              <CardContent className="p-4 sm:p-6">
                <h3 id="monthly-trend-heading" className="text-sm font-semibold text-[#0F172A] mb-4">Monthly Request Trend</h3>
                <div className="h-64 sm:h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data.monthlyTrend} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#64748B" }} />
                      <YAxis tick={{ fontSize: 11, fill: "#64748B" }} />
                      <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, borderColor: "#E2E8F0" }} />
                      <Area type="monotone" dataKey="requests" stackId="1" stroke="#1B365D" fill="#1B365D" fillOpacity={0.1} strokeWidth={2} name="Total Requests" />
                      <Area type="monotone" dataKey="automated" stackId="2" stroke="#FA4616" fill="#FA4616" fillOpacity={0.1} strokeWidth={2} name="Automated" />
                      <Area type="monotone" dataKey="exceptions" stackId="3" stroke="#EF4444" fill="#EF4444" fillOpacity={0.1} strokeWidth={2} name="Exceptions" />
                      <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Category Breakdown */}
          <section aria-labelledby="category-breakdown-heading">
            <Card className="h-full">
              <CardContent className="p-4 sm:p-6">
                <h3 id="category-breakdown-heading" className="text-sm font-semibold text-[#0F172A] mb-4">Spend by Category</h3>
                <div className="h-56">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={data.categoryBreakdown}
                        dataKey="amount"
                        nameKey="category"
                        cx="50%"
                        cy="50%"
                        outerRadius="75%"
                        innerRadius="45%"
                        strokeWidth={2}
                        stroke="#fff"
                      >
                        {data.categoryBreakdown.map((_, idx) => (
                          <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => formatCurrency(Number(value))} contentStyle={{ fontSize: 12, borderRadius: 8, borderColor: "#E2E8F0" }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                {/* Legend */}
                <div className="grid grid-cols-2 gap-1.5 mt-3">
                  {data.categoryBreakdown.map((cat, idx) => (
                    <div key={cat.category} className="flex items-center gap-1.5 text-[10px]">
                      <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: PIE_COLORS[idx] }} aria-hidden="true" />
                      <span className="text-[#64748B] truncate">{cat.category}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </section>
        </div>

        {/* Agent Performance */}
        <section aria-labelledby="agent-performance-heading">
          <Card>
            <CardContent className="p-4 sm:p-6">
              <h3 id="agent-performance-heading" className="text-sm font-semibold text-[#0F172A] mb-4">AI Agent Performance</h3>
              <div className="h-64 sm:h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.agentPerformance} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="agent" tick={{ fontSize: 10, fill: "#64748B" }} interval={0} angle={-15} textAnchor="end" height={60} />
                    <YAxis yAxisId="left" tick={{ fontSize: 11, fill: "#64748B" }} />
                    <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: "#64748B" }} domain={[95, 100]} />
                    <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, borderColor: "#E2E8F0" }} />
                    <Bar yAxisId="left" dataKey="tasks" fill="#1B365D" radius={[4, 4, 0, 0]} name="Tasks Processed" />
                    <Bar yAxisId="right" dataKey="successRate" fill="#10B981" radius={[4, 4, 0, 0]} name="Success Rate %" />
                    <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Category Table */}
        <section aria-labelledby="category-table-heading">
          <Card>
            <CardContent className="p-4 sm:p-6">
              <h3 id="category-table-heading" className="text-sm font-semibold text-[#0F172A] mb-4">Category Details</h3>
              {/* Mobile cards */}
              <div className="sm:hidden space-y-3">
                {data.categoryBreakdown.map((cat, idx) => (
                  <div key={cat.category} className="border border-[#E2E8F0] rounded-lg p-3 flex items-center gap-3">
                    <span className="w-3 h-3 rounded-sm shrink-0" style={{ backgroundColor: PIE_COLORS[idx] }} aria-hidden="true" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-[#0F172A]">{cat.category}</p>
                      <p className="text-[11px] text-[#64748B]">{cat.count} requests</p>
                    </div>
                    <p className="text-xs font-bold text-[#0F172A]">{formatCurrency(cat.amount)}</p>
                  </div>
                ))}
              </div>
              {/* Desktop table */}
              <div className="hidden sm:block overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#E2E8F0]">
                      <th className="pb-2 text-[#64748B] font-medium">Category</th>
                      <th className="pb-2 text-[#64748B] font-medium text-right">Spend</th>
                      <th className="pb-2 text-[#64748B] font-medium text-right">Requests</th>
                      <th className="pb-2 text-[#64748B] font-medium text-right">Avg/Request</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.categoryBreakdown.map((cat, idx) => (
                      <tr key={cat.category} className="border-b border-[#F1F5F9] last:border-0">
                        <td className="py-2.5 font-medium text-[#0F172A] flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: PIE_COLORS[idx] }} aria-hidden="true" />
                          {cat.category}
                        </td>
                        <td className="py-2.5 text-right text-[#0F172A]">{formatCurrency(cat.amount)}</td>
                        <td className="py-2.5 text-right text-[#64748B]">{cat.count}</td>
                        <td className="py-2.5 text-right text-[#64748B]">{formatCurrency(Math.round(cat.amount / cat.count))}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </>
  );
}
