import type { AiMessage, AiResponseMetadata } from "@/lib/types";
import { generateId } from "@/lib/utils";

export function generateAiResponse(userMessage: string): AiMessage {
  const lower = userMessage.toLowerCase();
  let content: string;
  let metadata: AiResponseMetadata | undefined;

  if (lower.includes("laptop") || lower.includes("macbook") || lower.includes("computer") || lower.includes("hire")) {
    content =
      "I've completed multi-agent analysis for your hardware procurement request. The Vendor Recommendation Agent (confidence: 94%) identified preferred suppliers with negotiated enterprise pricing. Budget Validation Agent confirms allocation availability. Risk Assessment Agent scored this as low-risk with standard approval routing via UiPath Orchestrator.";
    metadata = {
      vendors: [
        { name: "Dell Technologies", price: 1350, rating: 4.7, delivery: "3-5 business days", preferred: true },
        { name: "Apple Inc.", price: 2990, rating: 4.8, delivery: "5-7 business days", preferred: true },
        { name: "Lenovo ThinkPad", price: 1199, rating: 4.5, delivery: "5-7 business days", preferred: false },
      ],
      budget: { allocated: 150000, used: 82000, remaining: 68000, approved: true, department: "IT Hardware" },
      risk: { level: "low", factors: ["Approved vendor list", "Within quarterly budget", "Standard hardware category", "Pre-negotiated contract"], score: 12, mitigations: ["Bulk discount applied (15% off MSRP)", "Extended warranty included"] },
      workflow: { stage: "Vendor Selection", nextStep: "Manager Approval", estimatedTime: "2-4 hours", approvalChain: ["IT Manager", "VP Engineering"] },
    };
  } else if (lower.includes("cloud") || lower.includes("aws") || lower.includes("infrastructure") || lower.includes("server")) {
    content =
      "⚠️ Budget threshold alert triggered. My analysis shows this cloud infrastructure request exceeds 80% of quarterly cloud allocation. The Risk Analysis Agent (confidence: 88%) flagged single-vendor concentration risk. Routing to Finance Escalation workflow per UiPath Maestro BPMN policy. CTO and CFO approval required.";
    metadata = {
      vendors: [
        { name: "Amazon Web Services", price: 125000, rating: 4.9, delivery: "Immediate provisioning", preferred: true },
        { name: "Microsoft Azure", price: 118000, rating: 4.7, delivery: "1-2 business days", preferred: true },
        { name: "Google Cloud Platform", price: 121000, rating: 4.6, delivery: "Immediate provisioning", preferred: false },
      ],
      budget: { allocated: 200000, used: 155000, remaining: 45000, approved: false, department: "Cloud Infrastructure" },
      risk: { level: "medium", factors: ["Budget threshold exceeded (80%+)", "Single vendor concentration (>60% AWS)", "Requires executive approval chain", "SOC2 review triggered"], score: 52, mitigations: ["Multi-cloud strategy recommended", "Reserved instance pricing saves 34%", "Spot instance migration for dev workloads"] },
      workflow: { stage: "Budget Review — Escalated", nextStep: "Finance Director Review", estimatedTime: "1-2 business days", approvalChain: ["Engineering Lead", "CTO", "CFO"] },
    };
  } else if (lower.includes("software") || lower.includes("saas") || lower.includes("license") || lower.includes("renewal")) {
    content =
      "Software procurement analysis complete. Compliance Agent (confidence: 96%) verified license terms against enterprise agreement. Existing EA with Microsoft covers 3 of 5 requested tools. Auto-approval eligible for sub-$10K requests per orchestration policy. UiPath Robot generating PO automatically.";
    metadata = {
      vendors: [
        { name: "Microsoft EA Direct", price: 8400, rating: 4.8, delivery: "Instant activation", preferred: true },
        { name: "CDW Enterprise", price: 9200, rating: 4.4, delivery: "1-2 business days", preferred: true },
        { name: "SHI International", price: 8800, rating: 4.5, delivery: "Same day", preferred: false },
      ],
      budget: { allocated: 75000, used: 42000, remaining: 33000, approved: true, department: "Software Licenses" },
      risk: { level: "low", factors: ["Enterprise agreement active", "SOC2 compliant vendor", "GDPR DPA in place", "Within auto-approve threshold"], score: 8, mitigations: ["EA discount: 22% below MSRP", "True-up available Q4"] },
      workflow: { stage: "Auto-Approval Eligible", nextStep: "PO Generation (UiPath Robot)", estimatedTime: "< 30 minutes", approvalChain: ["Auto-approved via Orchestrator policy"] },
    };
  } else if (lower.includes("audit") || lower.includes("security") || lower.includes("compliance")) {
    content =
      "🛡️ High-value professional services request detected. Risk Analysis Agent (confidence: 91%) identified vendor certification gap — CrowdStrike ISO 27001 renewal pending. Compliance Agent recommending hold until vendor remediation confirmed. Exception workflow triggered via UiPath Maestro.";
    metadata = {
      vendors: [
        { name: "CrowdStrike", price: 85000, rating: 4.6, delivery: "2-4 weeks", preferred: true },
        { name: "Mandiant (Google)", price: 92000, rating: 4.8, delivery: "3-4 weeks", preferred: false },
        { name: "Palo Alto Unit 42", price: 78000, rating: 4.5, delivery: "2-3 weeks", preferred: false },
      ],
      budget: { allocated: 100000, used: 15000, remaining: 85000, approved: false, department: "Security Operations" },
      risk: { level: "high", factors: ["Vendor certification lapse (ISO 27001)", "Amount exceeds departmental threshold", "Previous audit findings unresolved", "CISO escalation required"], score: 72, mitigations: ["Alternative vendor evaluation initiated", "Interim pen-test from approved panel", "Risk acceptance form available"] },
      workflow: { stage: "Exception — Compliance Hold", nextStep: "CISO Review", estimatedTime: "3-5 business days", approvalChain: ["Security Lead", "CISO", "CRO"] },
    };
  } else {
    content =
      "I've initiated multi-agent procurement analysis via UiPath Orchestrator. The request is being processed through: (1) NLP Classification Agent, (2) Vendor Recommendation Agent, (3) Budget Validation Agent, and (4) Risk Assessment Agent. I'll route this through the appropriate BPMN workflow based on category, amount, and risk profile.";
    metadata = {
      workflow: { stage: "Initial Analysis", nextStep: "Category Classification (AI Agent)", estimatedTime: "Processing...", approvalChain: ["Pending classification"] },
      risk: { level: "low", factors: ["Multi-agent analysis in progress", "Preliminary risk scan: nominal"], score: 5, mitigations: ["Standard orchestration policy applied"] },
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
    content: "UiPath ProcureMind AI Orchestrator online. Connected to 5 AI agents, SAP Ariba, and UiPath Automation Cloud. I can process procurement requests, validate budgets, assess vendor risk, check compliance, and route approvals — all orchestrated via Maestro BPMN workflows. How can I help?",
    timestamp: "2026-05-24T10:00:00Z",
  },
];
