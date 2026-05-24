export interface WorkflowNode {
  id: string;
  type: "ai-agent" | "human-approval" | "automation" | "decision" | "start" | "end" | "exception";
  label: string;
  status: "completed" | "active" | "pending" | "error";
  description?: string;
}

export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
  type?: "default" | "exception";
}

export interface WorkflowInstance {
  id: string;
  requestId: string;
  status: "running" | "completed" | "paused" | "error";
  currentNode: string;
  startedAt: string;
  completedAt?: string;
  progress: number;
}

export const procurementWorkflowNodes: WorkflowNode[] = [
  { id: "start", type: "start", label: "Request Submitted", status: "completed" },
  { id: "ai-analyze", type: "ai-agent", label: "AI Request Analysis", status: "completed", description: "Natural language processing and categorization" },
  { id: "budget-check", type: "ai-agent", label: "Budget Validation", status: "completed", description: "Validates against department budget limits" },
  { id: "vendor-rec", type: "ai-agent", label: "Vendor Recommendation", status: "active", description: "AI suggests optimal vendors based on criteria" },
  { id: "risk-assess", type: "ai-agent", label: "Risk Assessment", status: "pending", description: "Compliance and risk scoring" },
  { id: "decision-1", type: "decision", label: "Auto-Approve?", status: "pending", description: "If amount < $10K and risk = low" },
  { id: "manager-approval", type: "human-approval", label: "Manager Approval", status: "pending", description: "Human review and approval" },
  { id: "generate-po", type: "automation", label: "Generate PO", status: "pending", description: "UiPath automation creates purchase order" },
  { id: "invoice-recon", type: "ai-agent", label: "Invoice Reconciliation", status: "pending", description: "Matches invoice to PO and delivery" },
  { id: "finance-approval", type: "human-approval", label: "Finance Approval", status: "pending", description: "Final finance sign-off" },
  { id: "end", type: "end", label: "Workflow Complete", status: "pending" },
  { id: "exception-handler", type: "exception", label: "Exception Handler", status: "pending", description: "Routes to human intervention" },
];

export const procurementWorkflowEdges: WorkflowEdge[] = [
  { id: "e1", source: "start", target: "ai-analyze" },
  { id: "e2", source: "ai-analyze", target: "budget-check" },
  { id: "e3", source: "budget-check", target: "vendor-rec" },
  { id: "e4", source: "vendor-rec", target: "risk-assess" },
  { id: "e5", source: "risk-assess", target: "decision-1" },
  { id: "e6", source: "decision-1", target: "generate-po", label: "Yes" },
  { id: "e7", source: "decision-1", target: "manager-approval", label: "No" },
  { id: "e8", source: "manager-approval", target: "generate-po" },
  { id: "e9", source: "generate-po", target: "invoice-recon" },
  { id: "e10", source: "invoice-recon", target: "finance-approval" },
  { id: "e11", source: "finance-approval", target: "end" },
  { id: "e12", source: "budget-check", target: "exception-handler", type: "exception" },
  { id: "e13", source: "risk-assess", target: "exception-handler", type: "exception" },
  { id: "e14", source: "exception-handler", target: "manager-approval" },
];

export function getWorkflowInstances(): WorkflowInstance[] {
  return [
    {
      id: "WF-001",
      requestId: "PR-001",
      status: "running",
      currentNode: "vendor-rec",
      startedAt: "2026-05-20T09:00:00Z",
      progress: 35,
    },
    {
      id: "WF-002",
      requestId: "PR-002",
      status: "paused",
      currentNode: "budget-check",
      startedAt: "2026-05-19T14:00:00Z",
      progress: 20,
    },
    {
      id: "WF-003",
      requestId: "PR-003",
      status: "completed",
      currentNode: "end",
      startedAt: "2026-05-18T11:00:00Z",
      completedAt: "2026-05-19T16:00:00Z",
      progress: 100,
    },
    {
      id: "WF-004",
      requestId: "PR-006",
      status: "running",
      currentNode: "risk-assess",
      startedAt: "2026-05-21T07:00:00Z",
      progress: 45,
    },
  ];
}
