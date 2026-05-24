export interface ProcurementRequest {
  id: string;
  title: string;
  description: string;
  requester: string;
  department: string;
  amount: number;
  currency: string;
  status: "pending" | "in-review" | "approved" | "rejected" | "exception";
  priority: "low" | "medium" | "high" | "critical";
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
  status: "active" | "idle" | "error" | "processing";
  tasksCompleted: number;
  tasksFailed: number;
  avgResponseTime: number;
  lastActive: string;
  currentTask?: string;
  uptime: number;
}

export interface Approval {
  id: string;
  requestId: string;
  title: string;
  requester: string;
  amount: number;
  approver: string;
  status: "pending" | "approved" | "rejected" | "escalated";
  dueDate: string;
  aiRecommendation: "approve" | "reject" | "review";
  riskLevel: "low" | "medium" | "high";
  notes?: string;
}

export interface ProcurementException {
  id: string;
  requestId: string;
  type: "budget-exceeded" | "vendor-mismatch" | "missing-invoice" | "compliance-risk" | "duplicate-request" | "approval-timeout";
  severity: "low" | "medium" | "high" | "critical";
  title: string;
  description: string;
  detectedBy: string;
  detectedAt: string;
  status: "open" | "investigating" | "resolved" | "escalated";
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
  monthlyTrend: { month: string; requests: number; automated: number; exceptions: number }[];
  categoryBreakdown: { category: string; amount: number; count: number }[];
  agentPerformance: { agent: string; tasks: number; successRate: number }[];
}

export const mockRequests: ProcurementRequest[] = [
  {
    id: "PR-001",
    title: "MacBook Pro M4 - Design Team",
    description: "20 MacBook Pro M4 laptops for the expanding design team",
    requester: "Sarah Chen",
    department: "Design",
    amount: 59800,
    currency: "USD",
    status: "in-review",
    priority: "high",
    createdAt: "2026-05-20T09:00:00Z",
    updatedAt: "2026-05-20T10:30:00Z",
    vendor: "Apple Inc.",
    category: "Hardware",
    aiScore: 92,
    workflowStage: "Vendor Validation",
  },
  {
    id: "PR-002",
    title: "Cloud Infrastructure - Q3 Expansion",
    description: "AWS infrastructure scaling for Q3 product launch",
    requester: "Michael Torres",
    department: "Engineering",
    amount: 125000,
    currency: "USD",
    status: "pending",
    priority: "critical",
    createdAt: "2026-05-19T14:00:00Z",
    updatedAt: "2026-05-20T08:00:00Z",
    vendor: "Amazon Web Services",
    category: "Cloud Services",
    aiScore: 88,
    workflowStage: "Budget Validation",
  },
  {
    id: "PR-003",
    title: "Office Furniture - New Floor",
    description: "Standing desks and ergonomic chairs for 5th floor",
    requester: "Lisa Park",
    department: "Facilities",
    amount: 34500,
    currency: "USD",
    status: "approved",
    priority: "medium",
    createdAt: "2026-05-18T11:00:00Z",
    updatedAt: "2026-05-19T16:00:00Z",
    vendor: "Herman Miller",
    category: "Furniture",
    aiScore: 95,
    workflowStage: "PO Generated",
  },
  {
    id: "PR-004",
    title: "Marketing SaaS Tools Bundle",
    description: "Annual subscription for HubSpot, Figma, and Notion",
    requester: "James Wilson",
    department: "Marketing",
    amount: 18200,
    currency: "USD",
    status: "approved",
    priority: "low",
    createdAt: "2026-05-17T08:30:00Z",
    updatedAt: "2026-05-18T14:00:00Z",
    vendor: "Multiple Vendors",
    category: "Software",
    aiScore: 97,
    workflowStage: "Completed",
  },
  {
    id: "PR-005",
    title: "Security Audit Services",
    description: "Annual penetration testing and security audit",
    requester: "David Kim",
    department: "Security",
    amount: 85000,
    currency: "USD",
    status: "exception",
    priority: "high",
    createdAt: "2026-05-16T10:00:00Z",
    updatedAt: "2026-05-20T09:00:00Z",
    vendor: "CrowdStrike",
    category: "Professional Services",
    aiScore: 74,
    workflowStage: "Exception - Budget Review",
  },
  {
    id: "PR-006",
    title: "50 Laptops for New Hires",
    description: "Dell Latitude laptops for Q3 new hire cohort",
    requester: "Amanda Foster",
    department: "HR",
    amount: 67500,
    currency: "USD",
    status: "in-review",
    priority: "high",
    createdAt: "2026-05-21T07:00:00Z",
    updatedAt: "2026-05-21T11:00:00Z",
    vendor: "Dell Technologies",
    category: "Hardware",
    aiScore: 90,
    workflowStage: "Risk Assessment",
  },
];

export const mockAgents: Agent[] = [
  {
    id: "agent-001",
    name: "Vendor Recommendation Agent",
    type: "vendor-recommendation",
    status: "active",
    tasksCompleted: 1247,
    tasksFailed: 12,
    avgResponseTime: 2.3,
    lastActive: "2026-05-24T10:30:00Z",
    currentTask: "Evaluating vendors for PR-002",
    uptime: 99.8,
  },
  {
    id: "agent-002",
    name: "Budget Validation Agent",
    type: "budget-validation",
    status: "processing",
    tasksCompleted: 2891,
    tasksFailed: 5,
    avgResponseTime: 1.1,
    lastActive: "2026-05-24T10:32:00Z",
    currentTask: "Validating budget for PR-006",
    uptime: 99.9,
  },
  {
    id: "agent-003",
    name: "Risk Analysis Agent",
    type: "risk-analysis",
    status: "active",
    tasksCompleted: 956,
    tasksFailed: 23,
    avgResponseTime: 4.7,
    lastActive: "2026-05-24T10:28:00Z",
    currentTask: "Compliance check for PR-005",
    uptime: 99.5,
  },
  {
    id: "agent-004",
    name: "Compliance Agent",
    type: "compliance",
    status: "idle",
    tasksCompleted: 734,
    tasksFailed: 8,
    avgResponseTime: 3.2,
    lastActive: "2026-05-24T09:45:00Z",
    uptime: 99.7,
  },
  {
    id: "agent-005",
    name: "Invoice Reconciliation Agent",
    type: "invoice-reconciliation",
    status: "active",
    tasksCompleted: 3421,
    tasksFailed: 31,
    avgResponseTime: 1.8,
    lastActive: "2026-05-24T10:31:00Z",
    currentTask: "Reconciling invoices batch #892",
    uptime: 99.6,
  },
];

export const mockApprovals: Approval[] = [
  {
    id: "APR-001",
    requestId: "PR-001",
    title: "MacBook Pro M4 - Design Team",
    requester: "Sarah Chen",
    amount: 59800,
    approver: "VP Design",
    status: "pending",
    dueDate: "2026-05-25T17:00:00Z",
    aiRecommendation: "approve",
    riskLevel: "low",
    notes: "Standard equipment refresh cycle. Vendor pricing validated.",
  },
  {
    id: "APR-002",
    requestId: "PR-002",
    title: "Cloud Infrastructure - Q3 Expansion",
    requester: "Michael Torres",
    amount: 125000,
    approver: "CTO",
    status: "pending",
    dueDate: "2026-05-24T17:00:00Z",
    aiRecommendation: "review",
    riskLevel: "medium",
    notes: "Amount exceeds quarterly cloud budget by 15%. Requires finance review.",
  },
  {
    id: "APR-003",
    requestId: "PR-005",
    title: "Security Audit Services",
    requester: "David Kim",
    amount: 85000,
    approver: "CISO",
    status: "escalated",
    dueDate: "2026-05-23T17:00:00Z",
    aiRecommendation: "review",
    riskLevel: "high",
    notes: "Budget exceeded. Previous vendor contract expired. New vendor evaluation needed.",
  },
  {
    id: "APR-004",
    requestId: "PR-006",
    title: "50 Laptops for New Hires",
    requester: "Amanda Foster",
    amount: 67500,
    approver: "VP HR",
    status: "pending",
    dueDate: "2026-05-26T17:00:00Z",
    aiRecommendation: "approve",
    riskLevel: "low",
    notes: "Aligned with Q3 hiring plan. Bulk pricing confirmed with Dell.",
  },
];

export const mockExceptions: ProcurementException[] = [
  {
    id: "EXC-001",
    requestId: "PR-005",
    type: "budget-exceeded",
    severity: "high",
    title: "Budget Limit Exceeded - Security Audit",
    description: "Request amount $85,000 exceeds department quarterly budget allocation of $75,000",
    detectedBy: "Budget Validation Agent",
    detectedAt: "2026-05-20T09:15:00Z",
    status: "escalated",
    assignedTo: "Finance Director",
  },
  {
    id: "EXC-002",
    requestId: "PR-002",
    type: "compliance-risk",
    severity: "medium",
    title: "Single Vendor Dependency Risk",
    description: "AWS spend concentration exceeds 60% of cloud budget. Diversification policy triggered.",
    detectedBy: "Risk Analysis Agent",
    detectedAt: "2026-05-19T15:30:00Z",
    status: "investigating",
    assignedTo: "Cloud Architecture Team",
  },
  {
    id: "EXC-003",
    requestId: "PR-003",
    type: "missing-invoice",
    severity: "low",
    title: "Missing Proforma Invoice",
    description: "Vendor has not provided proforma invoice within 48-hour SLA",
    detectedBy: "Invoice Reconciliation Agent",
    detectedAt: "2026-05-20T11:00:00Z",
    status: "open",
    assignedTo: "Procurement Team",
  },
  {
    id: "EXC-004",
    requestId: "PR-006",
    type: "vendor-mismatch",
    severity: "medium",
    title: "Preferred Vendor Override",
    description: "Selected vendor not in approved vendor list for hardware category. Manual approval required.",
    detectedBy: "Compliance Agent",
    detectedAt: "2026-05-21T08:45:00Z",
    status: "open",
    assignedTo: "Vendor Management",
  },
  {
    id: "EXC-005",
    requestId: "PR-001",
    type: "duplicate-request",
    severity: "low",
    title: "Potential Duplicate Request",
    description: "Similar request (PR-089) submitted 30 days ago for same department. AI confidence: 72%",
    detectedBy: "Risk Analysis Agent",
    detectedAt: "2026-05-20T10:00:00Z",
    status: "resolved",
    resolution: "Confirmed as new request - different team expansion",
  },
];

export const mockAnalytics: AnalyticsData = {
  totalRequests: 342,
  pendingApprovals: 18,
  automationRate: 72,
  costSavings: 1240000,
  exceptionCount: 23,
  avgProcessingTime: 4.2,
  monthlyTrend: [
    { month: "Jan", requests: 45, automated: 28, exceptions: 5 },
    { month: "Feb", requests: 52, automated: 35, exceptions: 4 },
    { month: "Mar", requests: 48, automated: 33, exceptions: 6 },
    { month: "Apr", requests: 61, automated: 46, exceptions: 3 },
    { month: "May", requests: 73, automated: 56, exceptions: 4 },
    { month: "Jun", requests: 63, automated: 49, exceptions: 1 },
  ],
  categoryBreakdown: [
    { category: "Hardware", amount: 450000, count: 89 },
    { category: "Software", amount: 320000, count: 124 },
    { category: "Cloud Services", amount: 280000, count: 45 },
    { category: "Professional Services", amount: 190000, count: 34 },
    { category: "Furniture", amount: 95000, count: 28 },
    { category: "Other", amount: 65000, count: 22 },
  ],
  agentPerformance: [
    { agent: "Vendor Recommendation", tasks: 1247, successRate: 99.0 },
    { agent: "Budget Validation", tasks: 2891, successRate: 99.8 },
    { agent: "Risk Analysis", tasks: 956, successRate: 97.6 },
    { agent: "Compliance", tasks: 734, successRate: 98.9 },
    { agent: "Invoice Reconciliation", tasks: 3421, successRate: 99.1 },
  ],
};
