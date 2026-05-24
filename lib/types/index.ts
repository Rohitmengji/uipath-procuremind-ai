// ============================================================================
// Domain Types — Procurement Platform
// ============================================================================

export type RequestStatus = "draft" | "pending" | "in-review" | "approved" | "rejected" | "exception";
export type Priority = "low" | "medium" | "high" | "critical";
export type AgentStatus = "active" | "idle" | "error" | "processing";
export type ApprovalStatus = "pending" | "approved" | "rejected" | "escalated";
export type ExceptionSeverity = "low" | "medium" | "high" | "critical";
export type ExceptionStatus = "open" | "investigating" | "resolved" | "escalated";

export interface ProcurementRequest {
  id: string;
  title: string;
  description: string;
  requester: string;
  department: string;
  amount: number;
  currency: string;
  status: RequestStatus;
  priority: Priority;
  createdAt: string;
  updatedAt: string;
  vendor?: string;
  category: string;
  aiScore: number;
  workflowStage: string;
}

export interface Agent {
  id: string;
  name: string;
  type: "vendor-recommendation" | "budget-validation" | "risk-analysis" | "compliance" | "invoice-reconciliation";
  status: AgentStatus;
  tasksCompleted: number;
  tasksFailed: number;
  avgResponseTime: number;
  lastActive: string;
  currentTask?: string;
  uptime: number;
  queue: number;
}

export interface Approval {
  id: string;
  requestId: string;
  title: string;
  requester: string;
  department: string;
  amount: number;
  approver: string;
  status: ApprovalStatus;
  dueDate: string;
  aiRecommendation: "approve" | "reject" | "review";
  riskLevel: "low" | "medium" | "high";
  notes?: string;
  createdAt: string;
}

export interface ProcurementException {
  id: string;
  requestId: string;
  type: "budget-exceeded" | "vendor-mismatch" | "missing-invoice" | "compliance-risk" | "duplicate-request" | "approval-timeout";
  severity: ExceptionSeverity;
  title: string;
  description: string;
  detectedBy: string;
  detectedAt: string;
  status: ExceptionStatus;
  resolution?: string;
  assignedTo?: string;
}

export interface AnalyticsData {
  totalRequests: number;
  pendingApprovals: number;
  automationRate: number;
  costSavings: number;
  exceptionCount: number;
  avgProcessingTime: number;
  monthlyTrend: MonthlyTrend[];
  categoryBreakdown: CategoryBreakdown[];
  agentPerformance: AgentPerformance[];
}

export interface MonthlyTrend {
  month: string;
  requests: number;
  automated: number;
  exceptions: number;
}

export interface CategoryBreakdown {
  category: string;
  amount: number;
  count: number;
}

export interface AgentPerformance {
  agent: string;
  tasks: number;
  successRate: number;
}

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
  edgeType?: "default" | "exception";
}

export interface WorkflowInstance {
  id: string;
  requestId: string;
  requestTitle: string;
  status: "running" | "completed" | "paused" | "error";
  currentNode: string;
  startedAt: string;
  completedAt?: string;
  progress: number;
}

export interface AiMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: string;
  metadata?: AiResponseMetadata;
}

export interface AiResponseMetadata {
  vendors?: VendorSuggestion[];
  budget?: BudgetAnalysis;
  risk?: RiskAssessment;
  workflow?: WorkflowSuggestion;
}

export interface VendorSuggestion {
  name: string;
  price: number;
  rating: number;
  delivery: string;
  preferred: boolean;
}

export interface BudgetAnalysis {
  allocated: number;
  used: number;
  remaining: number;
  approved: boolean;
  department: string;
}

export interface RiskAssessment {
  level: "low" | "medium" | "high";
  factors: string[];
  score: number;
  mitigations?: string[];
}

export interface WorkflowSuggestion {
  stage: string;
  nextStep: string;
  estimatedTime: string;
  approvalChain: string[];
}

export interface Toast {
  id: string;
  title: string;
  description?: string;
  variant: "default" | "success" | "warning" | "error";
  duration?: number;
}

// ============================================================================
// Orchestration & Activity Types
// ============================================================================

export type OrchestrationEventType =
  | "workflow_started"
  | "workflow_completed"
  | "agent_task"
  | "approval_required"
  | "approval_granted"
  | "approval_rejected"
  | "exception_detected"
  | "exception_resolved"
  | "escalation"
  | "human_intervention"
  | "sla_warning"
  | "budget_alert"
  | "compliance_check";

export interface OrchestrationEvent {
  id: string;
  type: OrchestrationEventType;
  title: string;
  description: string;
  timestamp: string;
  requestId?: string;
  agentId?: string;
  severity: "info" | "warning" | "critical" | "success";
  metadata?: Record<string, string | number | boolean>;
}

export interface AuditLogEntry {
  id: string;
  action: string;
  actor: string;
  target: string;
  timestamp: string;
  details: string;
  category: "workflow" | "approval" | "agent" | "exception" | "system";
}

export interface SlaMetric {
  name: string;
  target: number;
  current: number;
  unit: string;
  status: "on-track" | "at-risk" | "breached";
}

export interface DemoScenario {
  id: string;
  name: string;
  description: string;
  icon: string;
  type: "exception" | "escalation" | "reroute" | "approval";
}
