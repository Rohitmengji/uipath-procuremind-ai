"use client";

import { Header } from "@/components/layout/header";
import { motion } from "framer-motion";
import { mockExceptions } from "@/lib/mock-data";
import { AlertTriangle, Shield, FileWarning, Receipt, Users, Copy, Clock, CheckCircle2, ArrowUpRight } from "lucide-react";

const typeIcons: Record<string, typeof AlertTriangle> = {
  "budget-exceeded": FileWarning,
  "vendor-mismatch": Users,
  "missing-invoice": Receipt,
  "compliance-risk": Shield,
  "duplicate-request": Copy,
  "approval-timeout": Clock,
};

const typeColors: Record<string, string> = {
  "budget-exceeded": "#EF4444",
  "vendor-mismatch": "#F59E0B",
  "missing-invoice": "#64748B",
  "compliance-risk": "#8B5CF6",
  "duplicate-request": "#00B4D8",
  "approval-timeout": "#FA4616",
};

export default function ExceptionsPage() {
  const openCount = mockExceptions.filter((e) => e.status === "open").length;
  const investigatingCount = mockExceptions.filter((e) => e.status === "investigating").length;
  const escalatedCount = mockExceptions.filter((e) => e.status === "escalated").length;

  return (
    <>
      <Header title="Exception Center" subtitle="AI-Detected Procurement Issues" />
      <div className="p-8">
        {/* Summary */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl border border-[#E2E8F0] p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#EF4444]/10 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-[#EF4444]" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#0F172A]">{mockExceptions.length}</p>
                <p className="text-xs text-[#64748B]">Total Exceptions</p>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="bg-white rounded-xl border border-[#E2E8F0] p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#F59E0B]/10 flex items-center justify-center">
                <Clock className="w-5 h-5 text-[#F59E0B]" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#0F172A]">{openCount}</p>
                <p className="text-xs text-[#64748B]">Open</p>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-xl border border-[#E2E8F0] p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#8B5CF6]/10 flex items-center justify-center">
                <Shield className="w-5 h-5 text-[#8B5CF6]" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#0F172A]">{investigatingCount}</p>
                <p className="text-xs text-[#64748B]">Investigating</p>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="bg-white rounded-xl border border-[#E2E8F0] p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#FA4616]/10 flex items-center justify-center">
                <ArrowUpRight className="w-5 h-5 text-[#FA4616]" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#0F172A]">{escalatedCount}</p>
                <p className="text-xs text-[#64748B]">Escalated</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Exception List */}
        <div className="space-y-4">
          {mockExceptions.map((exc, i) => {
            const Icon = typeIcons[exc.type] || AlertTriangle;
            const color = typeColors[exc.type] || "#64748B";

            return (
              <motion.div
                key={exc.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
                className="bg-white rounded-xl border border-[#E2E8F0] p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${color}15` }}
                  >
                    <Icon className="w-5 h-5" style={{ color }} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-sm font-semibold text-[#0F172A]">{exc.title}</h3>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                        exc.severity === "critical" ? "bg-[#EF4444]/10 text-[#EF4444]" :
                        exc.severity === "high" ? "bg-[#F59E0B]/10 text-[#F59E0B]" :
                        exc.severity === "medium" ? "bg-[#00B4D8]/10 text-[#00B4D8]" :
                        "bg-[#64748B]/10 text-[#64748B]"
                      }`}>
                        {exc.severity}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                        exc.status === "open" ? "bg-[#F59E0B]/10 text-[#F59E0B]" :
                        exc.status === "investigating" ? "bg-[#8B5CF6]/10 text-[#8B5CF6]" :
                        exc.status === "escalated" ? "bg-[#EF4444]/10 text-[#EF4444]" :
                        "bg-[#10B981]/10 text-[#10B981]"
                      }`}>
                        {exc.status}
                      </span>
                    </div>
                    <p className="text-xs text-[#64748B] mb-3">{exc.description}</p>
                    <div className="flex items-center gap-4 text-[10px] text-[#64748B]">
                      <span>Detected by: <strong className="text-[#334155]">{exc.detectedBy}</strong></span>
                      <span>Request: <strong className="text-[#334155]">{exc.requestId}</strong></span>
                      {exc.assignedTo && <span>Assigned: <strong className="text-[#334155]">{exc.assignedTo}</strong></span>}
                    </div>
                    {exc.resolution && (
                      <div className="mt-3 flex items-center gap-2 px-3 py-2 bg-[#10B981]/5 border border-[#10B981]/20 rounded-lg">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
                        <p className="text-xs text-[#10B981]">{exc.resolution}</p>
                      </div>
                    )}
                  </div>

                  {/* Workflow Reroute Visualization */}
                  <div className="w-48 shrink-0">
                    <p className="text-[10px] text-[#64748B] uppercase tracking-wide mb-2">Workflow Action</p>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#EF4444]" />
                        <span className="text-[10px] text-[#334155]">Exception Detected</span>
                      </div>
                      <div className="w-px h-3 ml-1 bg-[#E2E8F0]" />
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
                        <span className="text-[10px] text-[#334155]">Human Intervention</span>
                      </div>
                      <div className="w-px h-3 ml-1 bg-[#E2E8F0]" />
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                        <span className="text-[10px] text-[#334155]">Workflow Rerouted</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </>
  );
}
