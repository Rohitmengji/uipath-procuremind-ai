"use client";

import { Header } from "@/components/layout/header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { mockExceptions } from "@/lib/data/mock-data";
import { AlertTriangle, Shield, FileWarning, Receipt, Users, Copy, Clock, CheckCircle2, ArrowUpRight } from "lucide-react";

const typeConfig: Record<string, { icon: typeof AlertTriangle; color: string }> = {
  "budget-exceeded": { icon: FileWarning, color: "#EF4444" },
  "vendor-mismatch": { icon: Users, color: "#F59E0B" },
  "missing-invoice": { icon: Receipt, color: "#64748B" },
  "compliance-risk": { icon: Shield, color: "#8B5CF6" },
  "duplicate-request": { icon: Copy, color: "#00B4D8" },
  "approval-timeout": { icon: Clock, color: "#FA4616" },
};

export default function ExceptionsPage() {
  const counts = {
    total: mockExceptions.length,
    open: mockExceptions.filter((e) => e.status === "open").length,
    investigating: mockExceptions.filter((e) => e.status === "investigating").length,
    escalated: mockExceptions.filter((e) => e.status === "escalated").length,
  };

  return (
    <>
      <Header title="Exception Center" subtitle="AI-Detected Procurement Issues" />
      <div className="p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Summary */}
        <section aria-labelledby="exception-summary-heading">
          <h2 id="exception-summary-heading" className="sr-only">Exception Summary</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Total", value: counts.total, icon: AlertTriangle, color: "#EF4444" },
              { label: "Open", value: counts.open, icon: Clock, color: "#F59E0B" },
              { label: "Investigating", value: counts.investigating, icon: Shield, color: "#8B5CF6" },
              { label: "Escalated", value: counts.escalated, icon: ArrowUpRight, color: "#FA4616" },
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

        {/* Exception list */}
        <section aria-labelledby="exception-list-heading" className="space-y-4">
          <h2 id="exception-list-heading" className="sr-only">Exception Details</h2>
          {mockExceptions.map((exc, i) => {
            const config = typeConfig[exc.type] ?? { icon: AlertTriangle, color: "#64748B" };
            const Icon = config.icon;
            return (
              <motion.div
                key={exc.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 + i * 0.04 }}
              >
                <Card>
                  <CardContent className="p-4 sm:p-5">
                    <div className="flex flex-col sm:flex-row gap-4">
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: `${config.color}12` }} aria-hidden="true">
                        <Icon className="w-4.5 h-4.5" style={{ color: config.color }} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h3 className="text-sm font-semibold text-[#0F172A]">{exc.title}</h3>
                          <Badge variant={exc.severity === "critical" ? "danger" : exc.severity === "high" ? "warning" : exc.severity === "medium" ? "info" : "default"}>
                            {exc.severity}
                          </Badge>
                          <Badge variant={exc.status === "open" ? "warning" : exc.status === "investigating" ? "purple" : exc.status === "escalated" ? "danger" : "success"}>
                            {exc.status}
                          </Badge>
                        </div>
                        <p className="text-xs text-[#64748B] mb-2">{exc.description}</p>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#64748B]">
                          <span>Detected by: <strong className="text-[#334155]">{exc.detectedBy}</strong></span>
                          <span>Request: <strong className="text-[#334155]">{exc.requestId}</strong></span>
                          {exc.assignedTo && <span>Assigned: <strong className="text-[#334155]">{exc.assignedTo}</strong></span>}
                        </div>
                        {exc.resolution && (
                          <div className="mt-2 flex items-center gap-2 px-3 py-2 bg-[#10B981]/5 border border-[#10B981]/20 rounded-lg">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0" aria-hidden="true" />
                            <p className="text-xs text-[#10B981]">{exc.resolution}</p>
                          </div>
                        )}
                      </div>

                      {/* Workflow reroute mini */}
                      <div className="hidden lg:block w-40 shrink-0">
                        <p className="text-[10px] text-[#64748B] uppercase tracking-wider mb-2 font-medium">Workflow Action</p>
                        <div className="space-y-1">
                          {["Exception Detected", "Human Intervention", "Workflow Rerouted"].map((step, idx) => (
                            <div key={step} className="flex items-center gap-2">
                              <span className={`w-2 h-2 rounded-full ${idx === 0 ? "bg-[#EF4444]" : idx === 1 ? "bg-[#F59E0B]" : "bg-[#10B981]"}`} aria-hidden="true" />
                              <span className="text-[10px] text-[#334155]">{step}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </section>
      </div>
    </>
  );
}
