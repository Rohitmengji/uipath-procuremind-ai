import { create } from "zustand";
import type { OrchestrationEvent, WorkflowNode } from "@/lib/types";
import { generateId } from "@/lib/utils";

interface DemoState {
  // Orchestration events (live activity feed)
  events: OrchestrationEvent[];
  addEvent: (event: Omit<OrchestrationEvent, "id" | "timestamp">) => void;

  // Workflow node overrides for demo scenarios
  nodeOverrides: Record<string, Partial<WorkflowNode>>;
  setNodeStatus: (nodeId: string, status: WorkflowNode["status"]) => void;
  resetNodes: () => void;

  // Demo scenario state
  activeScenario: string | null;
  isPlaying: boolean;

  // Demo trigger actions
  triggerBudgetException: () => void;
  triggerComplianceFailure: () => void;
  triggerApprovalEscalation: () => void;
  triggerAiReroute: () => void;
  resetDemo: () => void;
}

export const useDemoStore = create<DemoState>((set, get) => ({
  events: [
    {
      id: "evt-001",
      type: "workflow_started",
      title: "Workflow Initiated — PR-006",
      description: "50 Dell Latitude laptops procurement workflow started via UiPath Orchestrator",
      timestamp: "2026-05-24T10:32:00Z",
      requestId: "PR-006",
      severity: "info",
    },
    {
      id: "evt-002",
      type: "agent_task",
      title: "Vendor Agent — Analysis Complete",
      description: "Vendor Recommendation Agent evaluated 12 suppliers. Top match: Dell Technologies (92% confidence)",
      timestamp: "2026-05-24T10:30:00Z",
      requestId: "PR-006",
      agentId: "agent-001",
      severity: "success",
    },
    {
      id: "evt-003",
      type: "approval_required",
      title: "Manager Approval Required",
      description: "PR-001: MacBook Pro M4 order ($59,800) awaiting VP Design sign-off",
      timestamp: "2026-05-24T10:28:00Z",
      requestId: "PR-001",
      severity: "warning",
    },
    {
      id: "evt-004",
      type: "sla_warning",
      title: "SLA Warning — PR-002",
      description: "Cloud Infrastructure request approaching 48h SLA. Current wait: 44h",
      timestamp: "2026-05-24T10:25:00Z",
      requestId: "PR-002",
      severity: "warning",
    },
    {
      id: "evt-005",
      type: "exception_detected",
      title: "Budget Threshold Alert",
      description: "Security Audit (PR-005) exceeds quarterly allocation by $10,000. Escalated to Finance Director",
      timestamp: "2026-05-24T10:20:00Z",
      requestId: "PR-005",
      severity: "critical",
    },
    {
      id: "evt-006",
      type: "workflow_completed",
      title: "Workflow Complete — PR-003",
      description: "Office Furniture procurement fully processed. PO #PO-2026-0892 generated via UiPath Robot",
      timestamp: "2026-05-24T09:45:00Z",
      requestId: "PR-003",
      severity: "success",
    },
    {
      id: "evt-007",
      type: "agent_task",
      title: "Risk Agent — Compliance Check",
      description: "Risk Analysis Agent flagged single-vendor dependency on AWS (concentration > 60%)",
      timestamp: "2026-05-24T09:30:00Z",
      requestId: "PR-002",
      agentId: "agent-003",
      severity: "warning",
    },
    {
      id: "evt-008",
      type: "compliance_check",
      title: "Compliance Verified — PR-004",
      description: "Marketing SaaS bundle passed SOC2 and GDPR compliance checks via Automation Cloud",
      timestamp: "2026-05-24T09:15:00Z",
      requestId: "PR-004",
      severity: "success",
    },
  ],

  nodeOverrides: {},
  activeScenario: null,
  isPlaying: false,

  addEvent: (event) => {
    set((state) => ({
      events: [
        { ...event, id: generateId(), timestamp: new Date().toISOString() },
        ...state.events,
      ].slice(0, 50),
    }));
  },

  setNodeStatus: (nodeId, status) => {
    set((state) => ({
      nodeOverrides: { ...state.nodeOverrides, [nodeId]: { status } },
    }));
  },

  resetNodes: () => set({ nodeOverrides: {} }),

  triggerBudgetException: () => {
    const { addEvent, setNodeStatus } = get();
    set({ activeScenario: "budget-exception", isPlaying: true });

    addEvent({
      type: "exception_detected",
      title: "🚨 Budget Exception Triggered",
      description: "PR-002 Cloud Infrastructure ($125K) exceeds quarterly cloud budget by 15%. Workflow paused at Budget Validation node.",
      requestId: "PR-002",
      severity: "critical",
      metadata: { amount: 125000, threshold: 108750, overagePercent: 15 },
    });

    setNodeStatus("budget-check", "error");
    setNodeStatus("exception-handler", "active");

    setTimeout(() => {
      addEvent({
        type: "human_intervention",
        title: "Human Review Required",
        description: "Workflow interrupted — routing to Finance Director for budget exception approval. SLA: 4 hours.",
        requestId: "PR-002",
        severity: "warning",
      });
      set({ isPlaying: false });
    }, 1500);
  },

  triggerComplianceFailure: () => {
    const { addEvent, setNodeStatus } = get();
    set({ activeScenario: "compliance-failure", isPlaying: true });

    addEvent({
      type: "compliance_check",
      title: "⚠️ Compliance Failure Detected",
      description: "Vendor CrowdStrike missing ISO 27001 certification renewal. Contract SLA non-compliant.",
      requestId: "PR-005",
      severity: "critical",
      metadata: { vendor: "CrowdStrike", requirement: "ISO 27001", expiryDate: "2026-04-30" },
    });

    setNodeStatus("risk-assess", "error");
    setNodeStatus("exception-handler", "active");

    setTimeout(() => {
      addEvent({
        type: "escalation",
        title: "Escalated to CISO",
        description: "Compliance failure escalated via UiPath Maestro orchestration. Awaiting vendor remediation or alternative vendor selection.",
        requestId: "PR-005",
        severity: "warning",
      });
      set({ isPlaying: false });
    }, 1500);
  },

  triggerApprovalEscalation: () => {
    const { addEvent, setNodeStatus } = get();
    set({ activeScenario: "approval-escalation", isPlaying: true });

    addEvent({
      type: "sla_warning",
      title: "⏰ Approval SLA Breached",
      description: "PR-001 Manager Approval exceeded 24h SLA. Auto-escalating to VP level per orchestration policy.",
      requestId: "PR-001",
      severity: "critical",
      metadata: { originalApprover: "IT Manager", escalatedTo: "VP Engineering", waitTime: "26h" },
    });

    setNodeStatus("manager-approval", "error");

    setTimeout(() => {
      addEvent({
        type: "escalation",
        title: "Approval Escalated — VP Engineering",
        description: "UiPath Orchestrator auto-escalated approval chain. New approver notified via Slack integration.",
        requestId: "PR-001",
        severity: "warning",
      });
      setNodeStatus("manager-approval", "active");
      set({ isPlaying: false });
    }, 1500);
  },

  triggerAiReroute: () => {
    const { addEvent, setNodeStatus } = get();
    set({ activeScenario: "ai-reroute", isPlaying: true });

    addEvent({
      type: "agent_task",
      title: "🤖 AI Reroute Initiated",
      description: "Duplicate invoice detected for PR-006. AI Agent recommending workflow reroute to Invoice Reconciliation.",
      requestId: "PR-006",
      severity: "warning",
      metadata: { confidence: 94, duplicateOf: "INV-2026-0445" },
    });

    setNodeStatus("vendor-rec", "completed");
    setNodeStatus("risk-assess", "completed");
    setNodeStatus("decision-1", "active");

    setTimeout(() => {
      addEvent({
        type: "workflow_completed",
        title: "Reroute Complete",
        description: "AI Agent successfully rerouted workflow. Duplicate flagged for reconciliation. Original PO preserved.",
        requestId: "PR-006",
        severity: "success",
      });
      setNodeStatus("decision-1", "completed");
      setNodeStatus("generate-po", "active");
      set({ isPlaying: false });
    }, 2000);
  },

  resetDemo: () => {
    set({ nodeOverrides: {}, activeScenario: null, isPlaying: false });
  },
}));
