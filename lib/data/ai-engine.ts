import type { AiMessage, AiResponseMetadata } from "@/lib/types";
import { generateId } from "@/lib/utils";

export function generateAiResponse(userMessage: string): AiMessage {
  const lower = userMessage.toLowerCase();
  let content: string;
  let metadata: AiResponseMetadata | undefined;

  if (lower.includes("laptop") || lower.includes("macbook") || lower.includes("computer")) {
    content = "I've analyzed your hardware procurement request. Here's my recommendation based on vendor performance data, current pricing, and your department's budget allocation:";
    metadata = {
      vendors: [
        { name: "Apple Inc.", price: 2990, rating: 4.8, delivery: "5-7 business days", preferred: true },
        { name: "Dell Technologies", price: 2450, rating: 4.5, delivery: "3-5 business days", preferred: true },
        { name: "Lenovo", price: 2299, rating: 4.3, delivery: "7-10 business days", preferred: false },
      ],
      budget: { allocated: 150000, used: 82000, remaining: 68000, approved: true, department: "IT Hardware" },
      risk: { level: "low", factors: ["Approved vendor", "Within budget", "Standard category"], score: 15, mitigations: ["Pre-negotiated pricing available"] },
      workflow: { stage: "Vendor Selection", nextStep: "Manager Approval", estimatedTime: "2-4 hours", approvalChain: ["IT Manager", "VP Engineering"] },
    };
  } else if (lower.includes("cloud") || lower.includes("aws") || lower.includes("infrastructure")) {
    content = "I've evaluated your cloud infrastructure request. Note: This triggers a budget threshold alert as it exceeds 80% of quarterly cloud allocation:";
    metadata = {
      vendors: [
        { name: "Amazon Web Services", price: 125000, rating: 4.9, delivery: "Immediate provisioning", preferred: true },
        { name: "Microsoft Azure", price: 118000, rating: 4.7, delivery: "1-2 business days", preferred: true },
        { name: "Google Cloud Platform", price: 121000, rating: 4.6, delivery: "Immediate provisioning", preferred: false },
      ],
      budget: { allocated: 200000, used: 155000, remaining: 45000, approved: false, department: "Cloud Infrastructure" },
      risk: { level: "medium", factors: ["Budget threshold exceeded", "Single vendor concentration", "Requires CTO approval"], score: 45, mitigations: ["Multi-cloud strategy recommended", "Reserved instance pricing"] },
      workflow: { stage: "Budget Review", nextStep: "Finance Escalation", estimatedTime: "1-2 business days", approvalChain: ["Engineering Lead", "CTO", "CFO"] },
    };
  } else if (lower.includes("software") || lower.includes("saas") || lower.includes("license")) {
    content = "Software procurement request analyzed. I've checked license compliance, existing contracts, and enterprise agreements:";
    metadata = {
      vendors: [
        { name: "Direct Vendor", price: 15000, rating: 4.6, delivery: "Instant activation", preferred: true },
        { name: "CDW (Reseller)", price: 13800, rating: 4.4, delivery: "1-2 business days", preferred: false },
        { name: "SHI International", price: 14200, rating: 4.5, delivery: "1-2 business days", preferred: false },
      ],
      budget: { allocated: 75000, used: 42000, remaining: 33000, approved: true, department: "Software Licenses" },
      risk: { level: "low", factors: ["Approved category", "Within budget", "Existing EA available"], score: 10, mitigations: ["Enterprise agreement discount applicable"] },
      workflow: { stage: "Auto-Approval Eligible", nextStep: "PO Generation", estimatedTime: "30 minutes", approvalChain: ["Auto-approved"] },
    };
  } else {
    content = "I've received your procurement request. Let me analyze the requirements, check vendor availability, validate against your department budget, and assess compliance risks. I'll route this through the appropriate approval workflow.";
    metadata = {
      workflow: { stage: "Initial Analysis", nextStep: "Category Classification", estimatedTime: "Analyzing...", approvalChain: ["Pending classification"] },
      risk: { level: "low", factors: ["Analysis in progress"], score: 0 },
    };
  }

  return {
    id: generateId(),
    role: "assistant",
    content,
    timestamp: new Date().toISOString(),
    metadata,
  };
}

export const initialMessages: AiMessage[] = [
  {
    id: "sys-1",
    role: "system",
    content: "ProcureMind AI Assistant ready. I can help you create procurement requests, check budgets, find vendors, and track approvals. What do you need?",
    timestamp: "2026-05-24T10:00:00Z",
  },
];
