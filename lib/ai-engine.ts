export interface AiMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: string;
  metadata?: {
    vendors?: { name: string; price: number; rating: number; delivery: string }[];
    budget?: { allocated: number; used: number; remaining: number; approved: boolean };
    risk?: { level: string; factors: string[]; score: number };
    workflow?: { stage: string; nextStep: string; estimatedTime: string };
  };
}

export function generateAiResponse(userMessage: string): AiMessage {
  const lowerMsg = userMessage.toLowerCase();

  if (lowerMsg.includes("laptop") || lowerMsg.includes("macbook") || lowerMsg.includes("computer")) {
    return {
      id: `msg-${Date.now()}`,
      role: "assistant",
      content: "I've analyzed your hardware procurement request. Here's my recommendation based on vendor performance data, current pricing, and your department's budget allocation:",
      timestamp: new Date().toISOString(),
      metadata: {
        vendors: [
          { name: "Apple Inc.", price: 2990, rating: 4.8, delivery: "5-7 business days" },
          { name: "Dell Technologies", price: 2450, rating: 4.5, delivery: "3-5 business days" },
          { name: "Lenovo", price: 2299, rating: 4.3, delivery: "7-10 business days" },
        ],
        budget: { allocated: 150000, used: 82000, remaining: 68000, approved: true },
        risk: { level: "Low", factors: ["Approved vendor", "Within budget", "Standard category"], score: 15 },
        workflow: { stage: "Vendor Selection", nextStep: "Manager Approval", estimatedTime: "2-4 hours" },
      },
    };
  }

  if (lowerMsg.includes("cloud") || lowerMsg.includes("aws") || lowerMsg.includes("infrastructure")) {
    return {
      id: `msg-${Date.now()}`,
      role: "assistant",
      content: "I've evaluated your cloud infrastructure request. Note: This request triggers a budget threshold alert as it exceeds 80% of quarterly cloud allocation:",
      timestamp: new Date().toISOString(),
      metadata: {
        vendors: [
          { name: "Amazon Web Services", price: 125000, rating: 4.9, delivery: "Immediate provisioning" },
          { name: "Microsoft Azure", price: 118000, rating: 4.7, delivery: "1-2 business days" },
          { name: "Google Cloud Platform", price: 121000, rating: 4.6, delivery: "Immediate provisioning" },
        ],
        budget: { allocated: 200000, used: 155000, remaining: 45000, approved: false },
        risk: { level: "Medium", factors: ["Budget threshold exceeded", "Single vendor concentration", "Requires CTO approval"], score: 45 },
        workflow: { stage: "Budget Review", nextStep: "Finance Escalation", estimatedTime: "1-2 business days" },
      },
    };
  }

  if (lowerMsg.includes("software") || lowerMsg.includes("saas") || lowerMsg.includes("license")) {
    return {
      id: `msg-${Date.now()}`,
      role: "assistant",
      content: "Software procurement request analyzed. I've checked license compliance, existing contracts, and enterprise agreements:",
      timestamp: new Date().toISOString(),
      metadata: {
        vendors: [
          { name: "Direct Vendor", price: 15000, rating: 4.6, delivery: "Instant activation" },
          { name: "CDW (Reseller)", price: 13800, rating: 4.4, delivery: "1-2 business days" },
          { name: "SHI International", price: 14200, rating: 4.5, delivery: "1-2 business days" },
        ],
        budget: { allocated: 75000, used: 42000, remaining: 33000, approved: true },
        risk: { level: "Low", factors: ["Approved category", "Within budget", "Existing EA available"], score: 10 },
        workflow: { stage: "Auto-Approval Eligible", nextStep: "PO Generation", estimatedTime: "30 minutes" },
      },
    };
  }

  return {
    id: `msg-${Date.now()}`,
    role: "assistant",
    content: "I've received your procurement request. Let me analyze the requirements, check vendor availability, validate against your department budget, and assess any compliance risks. I'll route this through the appropriate approval workflow based on the amount and category.",
    timestamp: new Date().toISOString(),
    metadata: {
      workflow: { stage: "Initial Analysis", nextStep: "Category Classification", estimatedTime: "Analyzing..." },
      risk: { level: "Pending", factors: ["Analysis in progress"], score: 0 },
    },
  };
}

export const sampleConversation: AiMessage[] = [
  {
    id: "msg-1",
    role: "system",
    content: "ProcureMind AI Assistant ready. I can help you create procurement requests, check budgets, find vendors, and track approvals.",
    timestamp: "2026-05-24T10:00:00Z",
  },
  {
    id: "msg-2",
    role: "user",
    content: "I need to purchase 50 laptops for our new hire cohort starting in Q3.",
    timestamp: "2026-05-24T10:01:00Z",
  },
  {
    id: "msg-3",
    role: "assistant",
    content: "I've analyzed your hardware procurement request. Here's my recommendation based on vendor performance data, current pricing, and your department's budget allocation:",
    timestamp: "2026-05-24T10:01:05Z",
    metadata: {
      vendors: [
        { name: "Dell Technologies", price: 1350, rating: 4.5, delivery: "3-5 business days" },
        { name: "Lenovo", price: 1275, rating: 4.3, delivery: "7-10 business days" },
        { name: "HP Inc.", price: 1399, rating: 4.4, delivery: "5-7 business days" },
      ],
      budget: { allocated: 100000, used: 25000, remaining: 75000, approved: true },
      risk: { level: "Low", factors: ["Approved vendor list", "Within budget", "Aligned with hiring plan"], score: 12 },
      workflow: { stage: "Vendor Selection", nextStep: "Manager Approval → PO Generation", estimatedTime: "4-6 hours" },
    },
  },
];
