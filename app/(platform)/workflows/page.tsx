"use client";

import { useMemo } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  type Node,
  type Edge,
  Position,
  MarkerType,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { Header } from "@/components/layout/header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { workflowNodes, workflowEdges, workflowInstances } from "@/lib/data/mock-data";
import { useDemoStore } from "@/lib/stores/demo-store";
import {
  Bot,
  User,
  Zap,
  AlertTriangle,
  Shield,
  ArrowUpRight,
  RotateCcw,
  Activity,
  Clock,
  CheckCircle2,
} from "lucide-react";
import type { WorkflowNode as WFNode } from "@/lib/types";
import { cn, formatRelativeTime } from "@/lib/utils";

function getNodeStyle(type: WFNode["type"], status: WFNode["status"]) {
  if (status === "completed") return { bg: "#10B981", border: "#059669", text: "#fff" };
  if (status === "active") return { bg: "#FA4616", border: "#E03D12", text: "#fff" };
  if (status === "error") return { bg: "#EF4444", border: "#DC2626", text: "#fff" };

  const map: Record<string, { bg: string; border: string; text: string }> = {
    "ai-agent": { bg: "#EFF6FF", border: "#3B82F6", text: "#1E40AF" },
    "human-approval": { bg: "#FFF7ED", border: "#F59E0B", text: "#92400E" },
    automation: { bg: "#F0FDF4", border: "#10B981", text: "#065F46" },
    decision: { bg: "#FAF5FF", border: "#8B5CF6", text: "#5B21B6" },
    exception: { bg: "#FEF2F2", border: "#EF4444", text: "#991B1B" },
    start: { bg: "#F0FDF4", border: "#10B981", text: "#065F46" },
    end: { bg: "#F1F5F9", border: "#64748B", text: "#334155" },
  };
  return map[type] ?? { bg: "#F8FAFC", border: "#E2E8F0", text: "#334155" };
}

const nodeIcons: Record<string, string> = {
  "ai-agent": "🤖",
  "human-approval": "👤",
  automation: "⚡",
  decision: "◇",
  exception: "⚠️",
  start: "▶",
  end: "■",
};

const positions: Record<string, { x: number; y: number }> = {
  start: { x: 50, y: 250 },
  "ai-analyze": { x: 250, y: 250 },
  "budget-check": { x: 450, y: 250 },
  "vendor-rec": { x: 650, y: 250 },
  "risk-assess": { x: 850, y: 250 },
  "decision-1": { x: 1050, y: 250 },
  "manager-approval": { x: 1050, y: 430 },
  "generate-po": { x: 1250, y: 250 },
  "invoice-recon": { x: 1450, y: 250 },
  "finance-approval": { x: 1650, y: 250 },
  end: { x: 1850, y: 250 },
  "exception-handler": { x: 650, y: 460 },
};

const statusLabels: Record<string, string> = {
  completed: "Completed",
  active: "Running",
  pending: "Pending",
  error: "Failed",
};

export default function WorkflowsPage() {
  const { nodeOverrides, events, triggerBudgetException, triggerComplianceFailure, triggerApprovalEscalation, triggerAiReroute, resetDemo, isPlaying, activeScenario } = useDemoStore();

  const nodes: Node[] = useMemo(
    () =>
      workflowNodes.map((node) => {
        const overridden = nodeOverrides[node.id];
        const effectiveStatus = overridden?.status ?? node.status;
        const style = getNodeStyle(node.type, effectiveStatus);
        return {
          id: node.id,
          position: positions[node.id] ?? { x: 0, y: 0 },
          sourcePosition: Position.Right,
          targetPosition: Position.Left,
          data: {
            label: (
              <div className="flex flex-col items-center gap-0.5 px-2 py-1">
                <span className="text-base leading-none">{nodeIcons[node.type]}</span>
                <span className="text-[11px] font-semibold text-center leading-tight max-w-[100px]">
                  {node.label}
                </span>
                {effectiveStatus === "active" && (
                  <span className="text-[8px] px-1.5 py-px bg-white/30 rounded-full font-medium mt-0.5">
                    Running
                  </span>
                )}
                {effectiveStatus === "error" && (
                  <span className="text-[8px] px-1.5 py-px bg-white/30 rounded-full font-medium mt-0.5">
                    ⚠ Failed
                  </span>
                )}
              </div>
            ),
          },
          style: {
            background: style.bg,
            border: `2px solid ${style.border}`,
            borderRadius: "12px",
            padding: "8px 12px",
            color: style.text,
            minWidth: "120px",
            boxShadow:
              effectiveStatus === "active"
                ? `0 0 16px ${style.border}40`
                : effectiveStatus === "error"
                ? `0 0 16px ${style.border}60`
                : "0 1px 3px rgba(0,0,0,0.06)",
          },
        };
      }),
    [nodeOverrides]
  );

  const edges: Edge[] = useMemo(
    () =>
      workflowEdges.map((edge) => {
        const sourceNode = workflowNodes.find((n) => n.id === edge.source);
        const sourceOverride = nodeOverrides[edge.source];
        const sourceStatus = sourceOverride?.status ?? sourceNode?.status;
        const isException = edge.edgeType === "exception";
        const isExceptionActive = activeScenario && (nodeOverrides["exception-handler"]?.status === "active");

        return {
          id: edge.id,
          source: edge.source,
          target: edge.target,
          label: edge.label,
          type: "smoothstep",
          animated: isException ? !!isExceptionActive : sourceStatus === "active" || sourceStatus === "completed",
          style: {
            stroke: isException
              ? (isExceptionActive ? "#EF4444" : "#EF444460")
              : sourceStatus === "completed"
              ? "#10B981"
              : sourceStatus === "active"
              ? "#FA4616"
              : "#94A3B8",
            strokeWidth: sourceStatus === "active" || (isException && isExceptionActive) ? 3 : 2,
            strokeDasharray: isException ? "5,5" : undefined,
          },
          markerEnd: {
            type: MarkerType.ArrowClosed,
            color: isException ? "#EF4444" : sourceStatus === "completed" ? "#10B981" : "#94A3B8",
          },
          labelStyle: { fontSize: 10, fontWeight: 600 },
          labelBgStyle: { fill: "#fff", fillOpacity: 0.9 },
        };
      }),
    [nodeOverrides, activeScenario]
  );

  return (
    <>
      <Header title="BPMN Workflows" subtitle="UiPath Maestro Procurement Orchestration" />
      <div className="p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Workflow Instances */}
        <section aria-labelledby="instances-heading">
          <h2 id="instances-heading" className="sr-only">Active Workflow Instances</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {workflowInstances.map((inst, i) => (
              <motion.div
                key={inst.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                <Card className="h-full">
                  <CardContent className="p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono text-[#64748B]">{inst.id}</span>
                      <Badge
                        variant={
                          inst.status === "running" ? "success" :
                          inst.status === "paused" ? "warning" :
                          inst.status === "completed" ? "default" : "danger"
                        }
                      >
                        {inst.status}
                      </Badge>
                    </div>
                    <p className="text-sm font-medium text-[#0F172A] truncate">{inst.requestTitle}</p>
                    <Progress value={inst.progress} />
                    <p className="text-[11px] text-[#64748B]">{inst.progress}% complete</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* BPMN Canvas + Controls */}
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          {/* Canvas */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            aria-labelledby="workflow-canvas-heading"
            className="xl:col-span-3"
          >
            <Card className="overflow-hidden">
              <div className="px-4 sm:px-5 py-3 border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2 bg-[#F8FAFC]">
                <div className="flex items-center gap-3 flex-wrap">
                  <h2 id="workflow-canvas-heading" className="text-sm font-semibold text-[#0F172A]">
                    Procurement Workflow — BPMN View
                  </h2>
                  {activeScenario && (
                    <Badge variant="danger" className="animate-pulse">
                      {activeScenario === "budget-exception" && "Budget Exception Active"}
                      {activeScenario === "compliance-failure" && "Compliance Failure Active"}
                      {activeScenario === "approval-escalation" && "Approval Escalated"}
                      {activeScenario === "ai-reroute" && "AI Reroute Active"}
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-3 text-[10px]">
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#10B981]" aria-hidden="true" /> Completed</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#FA4616]" aria-hidden="true" /> Active</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#EF4444]" aria-hidden="true" /> Failed</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#E2E8F0] border border-[#94A3B8]" aria-hidden="true" /> Pending</span>
                </div>
              </div>
              <div
                style={{ height: "clamp(400px, 50vh, 600px)" }}
                role="img"
                aria-label="BPMN workflow diagram showing procurement process from request submission through AI analysis, budget validation, vendor recommendation, risk assessment, approval, PO generation, invoice reconciliation, and completion"
              >
                <ReactFlow
                  nodes={nodes}
                  edges={edges}
                  fitView
                  fitViewOptions={{ padding: 0.2 }}
                  proOptions={{ hideAttribution: true }}
                  minZoom={0.3}
                  maxZoom={1.5}
                >
                  <Background color="#E2E8F0" gap={20} size={1} />
                  <Controls className="!bg-white !border-[#E2E8F0] !shadow-sm !rounded-lg" />
                  <MiniMap
                    className="!bg-[#F8FAFC] !border-[#E2E8F0] !rounded-lg"
                    nodeColor={(node) => {
                      const override = nodeOverrides[node.id];
                      const wfNode = workflowNodes.find((n) => n.id === node.id);
                      if (!wfNode) return "#E2E8F0";
                      const effectiveStatus = override?.status ?? wfNode.status;
                      return getNodeStyle(wfNode.type, effectiveStatus).border;
                    }}
                  />
                </ReactFlow>
              </div>
            </Card>
          </motion.section>

          {/* Workflow Inspector Panel */}
          <motion.aside
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25 }}
            className="space-y-4"
            aria-label="Workflow inspector"
          >
            {/* Demo Triggers */}
            <Card className="border-[#FA4616]/20">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-semibold text-[#0F172A] flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-[#FA4616]" aria-hidden="true" />
                    Simulate Scenarios
                  </h3>
                  <Button variant="ghost" size="icon-sm" onClick={resetDemo} disabled={isPlaying} aria-label="Reset demo">
                    <RotateCcw className="w-3 h-3" />
                  </Button>
                </div>
                <div className="space-y-2">
                  <button onClick={triggerBudgetException} disabled={isPlaying} className="w-full px-3 py-2 text-[11px] font-medium rounded-lg border border-[#EF4444]/30 bg-[#EF4444]/5 text-[#EF4444] hover:bg-[#EF4444]/10 transition-colors disabled:opacity-50 text-left flex items-center gap-2">
                    <AlertTriangle className="w-3 h-3 shrink-0" /> Budget Exception
                  </button>
                  <button onClick={triggerComplianceFailure} disabled={isPlaying} className="w-full px-3 py-2 text-[11px] font-medium rounded-lg border border-[#8B5CF6]/30 bg-[#8B5CF6]/5 text-[#8B5CF6] hover:bg-[#8B5CF6]/10 transition-colors disabled:opacity-50 text-left flex items-center gap-2">
                    <Shield className="w-3 h-3 shrink-0" /> Compliance Failure
                  </button>
                  <button onClick={triggerApprovalEscalation} disabled={isPlaying} className="w-full px-3 py-2 text-[11px] font-medium rounded-lg border border-[#F59E0B]/30 bg-[#F59E0B]/5 text-[#F59E0B] hover:bg-[#F59E0B]/10 transition-colors disabled:opacity-50 text-left flex items-center gap-2">
                    <ArrowUpRight className="w-3 h-3 shrink-0" /> Approval Escalation
                  </button>
                  <button onClick={triggerAiReroute} disabled={isPlaying} className="w-full px-3 py-2 text-[11px] font-medium rounded-lg border border-[#00B4D8]/30 bg-[#00B4D8]/5 text-[#00B4D8] hover:bg-[#00B4D8]/10 transition-colors disabled:opacity-50 text-left flex items-center gap-2">
                    <Bot className="w-3 h-3 shrink-0" /> AI Reroute
                  </button>
                </div>
              </CardContent>
            </Card>

            {/* Orchestration Log */}
            <Card>
              <div className="px-4 py-3 border-b border-[#E2E8F0] flex items-center justify-between">
                <h3 className="text-xs font-semibold text-[#0F172A] flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-[#FA4616]" aria-hidden="true" />
                  Event Log
                </h3>
                <span className="flex items-center gap-1 text-[9px] text-[#10B981]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" aria-hidden="true" />
                  Live
                </span>
              </div>
              <div className="divide-y divide-[#F1F5F9] max-h-[300px] overflow-y-auto" role="log" aria-live="polite">
                {events.slice(0, 8).map((event) => {
                  const colors: Record<string, string> = { info: "#3B82F6", warning: "#F59E0B", critical: "#EF4444", success: "#10B981" };
                  const color = colors[event.severity];
                  return (
                    <div key={event.id} className="px-4 py-2.5">
                      <div className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: color }} aria-hidden="true" />
                        <div className="min-w-0">
                          <p className="text-[10px] font-medium text-[#0F172A] leading-tight truncate">{event.title}</p>
                          <p className="text-[9px] text-[#94A3B8] mt-0.5">{formatRelativeTime(event.timestamp)}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>

            {/* Node Legend */}
            <Card>
              <CardContent className="p-4">
                <h3 className="text-xs font-semibold text-[#0F172A] mb-3">Node Types</h3>
                <div className="space-y-2 text-[10px]">
                  <div className="flex items-center gap-2"><Bot className="w-3.5 h-3.5 text-[#3B82F6]" /> <span className="text-[#334155]">AI Agent (UiPath Coding Agent)</span></div>
                  <div className="flex items-center gap-2"><User className="w-3.5 h-3.5 text-[#F59E0B]" /> <span className="text-[#334155]">Human Approval</span></div>
                  <div className="flex items-center gap-2"><Zap className="w-3.5 h-3.5 text-[#10B981]" /> <span className="text-[#334155]">UiPath Robot Automation</span></div>
                  <div className="flex items-center gap-2"><span className="text-sm">◇</span> <span className="text-[#334155]">Orchestration Gateway</span></div>
                  <div className="flex items-center gap-2"><AlertTriangle className="w-3.5 h-3.5 text-[#EF4444]" /> <span className="text-[#334155]">Exception Handler</span></div>
                </div>
              </CardContent>
            </Card>
          </motion.aside>
        </div>
      </div>
    </>
  );
}
