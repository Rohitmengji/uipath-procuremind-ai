"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { mockApprovals } from "@/lib/data/mock-data";
import { useToastStore } from "@/lib/stores/toast-store";
import { CheckCircle2, XCircle, Clock, AlertTriangle, ThumbsUp, ThumbsDown } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import type { Approval } from "@/lib/types";

export default function ApprovalsPage() {
  const [approvals, setApprovals] = useState<Approval[]>(mockApprovals);
  const addToast = useToastStore((s) => s.addToast);

  const handleAction = (id: string, action: "approved" | "rejected") => {
    setApprovals((prev) => prev.map((a) => (a.id === id ? { ...a, status: action } : a)));
    addToast({
      title: action === "approved" ? "Request Approved" : "Request Rejected",
      description: `Approval ${id} has been ${action}.`,
      variant: action === "approved" ? "success" : "error",
    });
  };

  const counts = {
    pending: approvals.filter((a) => a.status === "pending").length,
    escalated: approvals.filter((a) => a.status === "escalated").length,
    approved: approvals.filter((a) => a.status === "approved").length,
    rejected: approvals.filter((a) => a.status === "rejected").length,
  };

  return (
    <>
      <Header title="Approval Center" subtitle="Manager Approval Workflow" />
      <div className="p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Stats */}
        <section aria-labelledby="approval-stats-heading">
          <h2 id="approval-stats-heading" className="sr-only">Approval Statistics</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Pending", value: counts.pending, icon: Clock, color: "#F59E0B" },
              { label: "Escalated", value: counts.escalated, icon: AlertTriangle, color: "#EF4444" },
              { label: "Approved", value: counts.approved, icon: CheckCircle2, color: "#10B981" },
              { label: "Rejected", value: counts.rejected, icon: XCircle, color: "#FA4616" },
            ].map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                <Card>
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${stat.color}12` }} aria-hidden="true">
                      <stat.icon className="w-4.5 h-4.5" style={{ color: stat.color }} />
                    </div>
                    <div>
                      <p className="text-xl font-bold text-[#0F172A]">{stat.value}</p>
                      <p className="text-[11px] text-[#64748B]">{stat.label}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Approval Cards */}
        <section aria-labelledby="approval-list-heading" className="space-y-4">
          <h2 id="approval-list-heading" className="sr-only">Approval Requests</h2>
          {approvals.map((approval, i) => (
            <motion.div
              key={approval.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 + i * 0.04 }}
            >
              <Card>
                <CardContent className="p-4 sm:p-6">
                  <div className="flex flex-col lg:flex-row lg:items-start gap-4 lg:gap-6">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <h3 className="text-sm sm:text-base font-semibold text-[#0F172A]">{approval.title}</h3>
                        <Badge variant={
                          approval.status === "pending" ? "warning" :
                          approval.status === "approved" ? "success" :
                          approval.status === "rejected" ? "danger" : "purple"
                        }>
                          {approval.status}
                        </Badge>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#64748B] mb-2">
                        <span>Requester: <strong className="text-[#334155]">{approval.requester}</strong></span>
                        <span>Amount: <strong className="text-[#334155]">{formatCurrency(approval.amount)}</strong></span>
                        <span>Approver: <strong className="text-[#334155]">{approval.approver}</strong></span>
                        <span>Dept: <strong className="text-[#334155]">{approval.department}</strong></span>
                      </div>
                      {approval.notes && (
                        <p className="text-xs text-[#64748B] bg-[#F8FAFC] px-3 py-2 rounded-lg border border-[#E2E8F0] mt-2">{approval.notes}</p>
                      )}
                    </div>

                    <div className="flex flex-row lg:flex-col items-start lg:items-end gap-3 shrink-0">
                      <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium ${
                        approval.aiRecommendation === "approve" ? "bg-[#10B981]/10 text-[#10B981]" :
                        approval.aiRecommendation === "reject" ? "bg-[#EF4444]/10 text-[#EF4444]" :
                        "bg-[#F59E0B]/10 text-[#F59E0B]"
                      }`}>
                        <span className="text-[9px] uppercase tracking-wider">AI:</span>
                        <span className="font-bold capitalize">{approval.aiRecommendation}</span>
                      </div>

                      <Badge variant={approval.riskLevel === "low" ? "success" : approval.riskLevel === "medium" ? "warning" : "danger"}>
                        Risk: {approval.riskLevel}
                      </Badge>

                      {approval.status === "pending" && (
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="success"
                            onClick={() => handleAction(approval.id, "approved")}
                            aria-label={`Approve ${approval.title}`}
                          >
                            <ThumbsUp className="w-3 h-3" /> Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="danger"
                            onClick={() => handleAction(approval.id, "rejected")}
                            aria-label={`Reject ${approval.title}`}
                          >
                            <ThumbsDown className="w-3 h-3" /> Reject
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </section>
      </div>
    </>
  );
}
