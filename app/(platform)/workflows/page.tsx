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
import { motion } from "framer-motion";
import { workflowNodes, workflowEdges, workflowInstances } from "@/lib/data/mock-data";
import { Bot, User, Zap } from "lucide-react";
import type { WorkflowNode as WFNode } from "@/lib/types";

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

export default function WorkflowsPage() {
  const nodes: Node[] = useMemo(
    () =>
      workflowNodes.map((node) => {
        const style = getNodeStyle(node.type, node.status);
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
                {node.status === "active" && (
                  <span className="text-[8px] px-1.5 py-px bg-white/30 rounded-full font-medium mt-0.5">
                    Running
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
            boxShadow: node.status === "active" ? `0 0 16px ${style.border}40` : "0 1px 3px rgba(0,0,0,0.06)",
          },
        };
      }),
    []
  );

  const edges: Edge[] = useMemo(
    () =>
      workflowEdges.map((edge) => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
        label: edge.label,
        type: "smoothstep",
        animated: edge.edgeType !== "exception" && workflowNodes.find((n) => n.id === edge.source)?.status === "active",
        style: {
          stroke: edge.edgeType === "exception" ? "#EF4444" : "#94A3B8",
          strokeWidth: 2,
          strokeDasharray: edge.edgeType === "exception" ? "5,5" : undefined,
        },
        markerEnd: { type: MarkerType.ArrowClosed, color: edge.edgeType === "exception" ? "#EF4444" : "#94A3B8" },
        labelStyle: { fontSize: 10, fontWeight: 600 },
        labelBgStyle: { fill: "#fff", fillOpacity: 0.9 },
      })),
    []
  );

  return (
    <>
      <Header title="BPMN Workflows" subtitle="Procurement Process Orchestration" />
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

        {/* BPMN Canvas */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          aria-labelledby="workflow-canvas-heading"
        >
          <Card className="overflow-hidden">
            <div className="px-4 sm:px-5 py-3 border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2 bg-[#F8FAFC]">
              <div className="flex items-center gap-3 flex-wrap">
                <h2 id="workflow-canvas-heading" className="text-sm font-semibold text-[#0F172A]">
                  Procurement Workflow — BPMN View
                </h2>
                <div className="flex items-center gap-2 text-[10px]">
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#10B981]" aria-hidden="true" /> Completed</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#FA4616]" aria-hidden="true" /> Active</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#E2E8F0] border border-[#94A3B8]" aria-hidden="true" /> Pending</span>
                </div>
              </div>
              <div className="flex items-center gap-3 text-[10px] text-[#64748B]">
                <span className="flex items-center gap-1"><Bot className="w-3 h-3" aria-hidden="true" /> AI Agent</span>
                <span className="flex items-center gap-1"><User className="w-3 h-3" aria-hidden="true" /> Human</span>
                <span className="flex items-center gap-1"><Zap className="w-3 h-3" aria-hidden="true" /> Automation</span>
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
                    const wfNode = workflowNodes.find((n) => n.id === node.id);
                    if (!wfNode) return "#E2E8F0";
                    return getNodeStyle(wfNode.type, wfNode.status).border;
                  }}
                />
              </ReactFlow>
            </div>
          </Card>
        </motion.section>
      </div>
    </>
  );
}
