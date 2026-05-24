"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { motion } from "framer-motion";
import { mockApprovals } from "@/lib/mock-data";
import { CheckCircle2, XCircle, Clock, AlertTriangle, ThumbsUp, ThumbsDown, Eye } from "lucide-react";
import { formatCurrency } from "@/lib/analytics";

export default function ApprovalsPage() {
  const [approvals, setApprovals] = useState(mockApprovals);

  const handleAction = (id: string, action: "approved" | "rejected") => {
    setApprovals((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: action } : a))
    );
  };

  const pendingCount = approvals.filter((a) => a.status === "pending").length;
  const escalatedCount = approvals.filter((a) => a.status === "escalated").length;

  return (
    <>
      <Header title="Approval Center" subtitle="Manager Approval Workflow" />
      <div className="p-8">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl border border-[#E2E8F0] p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#F59E0B]/10 flex items-center justify-center">
                <Clock className="w-5 h-5 text-[#F59E0B]" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#0F172A]">{pendingCount}</p>
                <p className="text-xs text-[#64748B]">Pending</p>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="bg-white rounded-xl border border-[#E2E8F0] p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#EF4444]/10 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-[#EF4444]" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#0F172A]">{escalatedCount}</p>
                <p className="text-xs text-[#64748B]">Escalated</p>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-xl border border-[#E2E8F0] p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#10B981]/10 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-[#10B981]" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#0F172A]">{approvals.filter(a => a.status === "approved").length}</p>
                <p className="text-xs text-[#64748B]">Approved</p>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="bg-white rounded-xl border border-[#E2E8F0] p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#FA4616]/10 flex items-center justify-center">
                <XCircle className="w-5 h-5 text-[#FA4616]" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#0F172A]">{approvals.filter(a => a.status === "rejected").length}</p>
                <p className="text-xs text-[#64748B]">Rejected</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Approval Cards */}
        <div className="space-y-4">
          {approvals.map((approval, i) => (
            <motion.div
              key={approval.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              className="bg-white rounded-xl border border-[#E2E8F0] p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-base font-semibold text-[#0F172A]">{approval.title}</h3>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-medium ${
                      approval.status === "pending" ? "bg-[#F59E0B]/10 text-[#F59E0B]" :
                      approval.status === "approved" ? "bg-[#10B981]/10 text-[#10B981]" :
                      approval.status === "rejected" ? "bg-[#EF4444]/10 text-[#EF4444]" :
                      "bg-[#8B5CF6]/10 text-[#8B5CF6]"
                    }`}>
                      {approval.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-[#64748B]">
                    <span>Requester: <strong className="text-[#334155]">{approval.requester}</strong></span>
                    <span>Amount: <strong className="text-[#334155]">{formatCurrency(approval.amount)}</strong></span>
                    <span>Approver: <strong className="text-[#334155]">{approval.approver}</strong></span>
                  </div>
                  {approval.notes && (
                    <p className="text-xs text-[#64748B] mt-2 bg-[#F8FAFC] px-3 py-2 rounded-lg">{approval.notes}</p>
                  )}
                </div>

                <div className="flex flex-col items-end gap-3">
                  {/* AI Recommendation Badge */}
                  <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium ${
                    approval.aiRecommendation === "approve" ? "bg-[#10B981]/10 text-[#10B981]" :
                    approval.aiRecommendation === "reject" ? "bg-[#EF4444]/10 text-[#EF4444]" :
                    "bg-[#F59E0B]/10 text-[#F59E0B]"
                  }`}>
                    <span className="text-[10px] uppercase tracking-wide">AI Recommends:</span>
                    <span className="font-bold">{approval.aiRecommendation}</span>
                  </div>

                  {/* Risk Level */}
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                    approval.riskLevel === "low" ? "bg-[#10B981]/10 text-[#10B981]" :
                    approval.riskLevel === "medium" ? "bg-[#F59E0B]/10 text-[#F59E0B]" :
                    "bg-[#EF4444]/10 text-[#EF4444]"
                  }`}>
                    Risk: {approval.riskLevel}
                  </span>

                  {/* Action Buttons */}
                  {approval.status === "pending" && (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleAction(approval.id, "approved")}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-[#10B981] text-white text-xs font-medium rounded-lg hover:bg-[#059669] transition-colors"
                      >
                        <ThumbsUp className="w-3 h-3" /> Approve
                      </button>
                      <button
                        onClick={() => handleAction(approval.id, "rejected")}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-[#EF4444] text-white text-xs font-medium rounded-lg hover:bg-[#DC2626] transition-colors"
                      >
                        <ThumbsDown className="w-3 h-3" /> Reject
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
}
