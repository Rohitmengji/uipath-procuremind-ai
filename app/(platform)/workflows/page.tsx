"use client";

import { useCallback, useMemo } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  Node,
  Edge,
  Position,
  MarkerType,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { Header } from "@/components/layout/header";
import { motion } from "framer-motion";
import { procurementWorkflowNodes, procurementWorkflowEdges, getWorkflowInstances } from "@/lib/workflow-engine";
import { Bot, User, Zap, GitBranch, AlertTriangle, Play, Square } from "lucide-react";

function getNodeColor(type: string, status: string) {
  if (status === "completed") return { bg: "#10B981", border: "#059669", text: "#fff" };
  if (status === "active") return { bg: "#FA4616", border: "#e03d12", text: "#fff" };
  if (status === "error") return { bg: "#EF4444", border: "#DC2626", text: "#fff" };
  
  switch (type) {
    case "ai-agent": return { bg: "#EFF6FF", border: "#3B82F6", text: "#1E40AF" };
    case "human-approval": return { bg: "#FFF7ED", border: "#F59E0B", text: "#92400E" };
    case "automation": return { bg: "#F0FDF4", border: "#10B981", text: "#065F46" };
    case "decision": return { bg: "#FAF5FF", border: "#8B5CF6", text: "#5B21B6" };
    case "exception": return { bg: "#FEF2F2", border: "#EF4444", text: "#991B1B" };
    case "start": return { bg: "#F0FDF4", border: "#10B981", text: "#065F46" };
    case "end": return { bg: "#F1F5F9", border: "#64748B", text: "#334155" };
    default: return { bg: "#F8FAFC", border: "#E2E8F0", text: "#334155" };
  }
}

function getNodeIcon(type: string) {
  switch (type) {
    case "ai-agent": return "🤖";
    case "human-approval": return "👤";
    case "automation": return "⚡";
    case "decision": return "◇";
    case "exception": return "⚠️";
    case "start": return "▶";
    case "end": return "■";
    default: return "•";
  }
}

export default function WorkflowsPage() {
  const instances = getWorkflowInstances();

  const nodes: Node[] = useMemo(() => {
    const positions: Record<string, { x: number; y: number }> = {
      "start": { x: 50, y: 250 },
      "ai-analyze": { x: 250, y: 250 },
      "budget-check": { x: 450, y: 250 },
      "vendor-rec": { x: 650, y: 250 },
      "risk-assess": { x: 850, y: 250 },
      "decision-1": { x: 1050, y: 250 },
      "manager-approval": { x: 1050, y: 420 },
      "generate-po": { x: 1250, y: 250 },
      "invoice-recon": { x: 1450, y: 250 },
      "finance-approval": { x: 1650, y: 250 },
      "end": { x: 1850, y: 250 },
      "exception-handler": { x: 650, y: 450 },
    };

    return procurementWorkflowNodes.map((node) => {
      const colors = getNodeColor(node.type, node.status);
      const pos = positions[node.id] || { x: 0, y: 0 };
      return {
        id: node.id,
        position: pos,
        sourcePosition: Position.Right,
        targetPosition: Position.Left,
        data: {
          label: (
            <div className="flex flex-col items-center gap-1 px-2 py-1">
              <span className="text-base">{getNodeIcon(node.type)}</span>
              <span className="text-xs font-semibold text-center leading-tight">{node.label}</span>
              {node.status === "active" && (
                <span className="text-[9px] px-1.5 py-0.5 bg-white/30 rounded-full font-medium">Running</span>
              )}
            </div>
          ),
        },
        style: {
          background: colors.bg,
          border: `2px solid ${colors.border}`,
          borderRadius: node.type === "decision" ? "12px" : "12px",
          padding: "8px 12px",
          color: colors.text,
          minWidth: "120px",
          boxShadow: node.status === "active" ? `0 0 20px ${colors.border}40` : "0 2px 4px rgba(0,0,0,0.05)",
        },
      };
    });
  }, []);

  const edges: Edge[] = useMemo(() => {
    return procurementWorkflowEdges.map((edge) => ({
      id: edge.id,
      source: edge.source,
      target: edge.target,
      label: edge.label,
      type: "smoothstep",
      animated: edge.type !== "exception" && procurementWorkflowNodes.find(n => n.id === edge.source)?.status === "active",
      style: {
        stroke: edge.type === "exception" ? "#EF4444" : "#94A3B8",
        strokeWidth: 2,
        strokeDasharray: edge.type === "exception" ? "5,5" : undefined,
      },
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color: edge.type === "exception" ? "#EF4444" : "#94A3B8",
      },
      labelStyle: { fontSize: 10, fontWeight: 600 },
      labelBgStyle: { fill: "#fff", fillOpacity: 0.9 },
    }));
  }, []);

  return (
    <>
      <Header title="BPMN Workflows" subtitle="Procurement Process Orchestration" />
      <div className="p-8">
        {/* Workflow Instances */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6"
        >
          {instances.map((inst) => (
            <div key={inst.id} className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-[#64748B]">{inst.id}</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                  inst.status === "running" ? "bg-[#10B981]/10 text-[#10B981]" :
                  inst.status === "paused" ? "bg-[#F59E0B]/10 text-[#F59E0B]" :
                  inst.status === "completed" ? "bg-[#64748B]/10 text-[#64748B]" :
                  "bg-[#EF4444]/10 text-[#EF4444]"
                }`}>
                  {inst.status}
                </span>
              </div>
              <p className="text-sm font-medium text-[#0F172A] mb-2">{inst.requestId}</p>
              <div className="w-full h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${inst.progress}%`,
                    backgroundColor: inst.status === "completed" ? "#10B981" : "#FA4616"
                  }}
                />
              </div>
              <p className="text-[10px] text-[#64748B] mt-1">{inst.progress}% complete</p>
            </div>
          ))}
        </motion.div>

        {/* BPMN Canvas */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl border border-[#E2E8F0] shadow-sm overflow-hidden"
          style={{ height: "600px" }}
        >
          <div className="px-4 py-3 border-b border-[#E2E8F0] flex items-center justify-between bg-[#F8FAFC]">
            <div className="flex items-center gap-4">
              <h3 className="text-sm font-semibold text-[#0F172A]">Procurement Workflow — BPMN View</h3>
              <div className="flex items-center gap-3 text-[10px]">
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" /> Completed</span>
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-[#FA4616]" /> Active</span>
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-[#E2E8F0] border border-[#94A3B8]" /> Pending</span>
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" /> Exception</span>
              </div>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-[#64748B]">
              <span className="flex items-center gap-1"><Bot className="w-3 h-3" /> AI Agent</span>
              <span className="flex items-center gap-1"><User className="w-3 h-3" /> Human</span>
              <span className="flex items-center gap-1"><Zap className="w-3 h-3" /> Automation</span>
            </div>
          </div>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            fitView
            fitViewOptions={{ padding: 0.2 }}
            proOptions={{ hideAttribution: true }}
          >
            <Background color="#E2E8F0" gap={20} size={1} />
            <Controls className="!bg-white !border-[#E2E8F0] !shadow-sm" />
            <MiniMap
              className="!bg-[#F8FAFC] !border-[#E2E8F0]"
              nodeColor={(node) => {
                const wfNode = procurementWorkflowNodes.find(n => n.id === node.id);
                if (!wfNode) return "#E2E8F0";
                return getNodeColor(wfNode.type, wfNode.status).border;
              }}
            />
          </ReactFlow>
        </motion.div>
      </div>
    </>
  );
}
