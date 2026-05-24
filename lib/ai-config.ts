// ============================================================================
// AI Mode Configuration
// ============================================================================
// Toggle between "mock" (deterministic, no API key needed) and "openai" (real LLM).
//
// To use OpenAI mode:
// 1. Set AI_MODE to "openai" below
// 2. Add OPENAI_API_KEY to your .env.local file
// 3. Optionally change the model
// ============================================================================

export type AiMode = "mock" | "openai";

/**
 * Change this to switch AI modes:
 * - "mock"   → Local keyword-matching engine (instant, deterministic, no API key)
 * - "openai" → Real OpenAI API calls (requires OPENAI_API_KEY in .env.local)
 */
export const AI_MODE: AiMode = "openai";

/**
 * OpenAI model to use when in "openai" mode.
 */
export const OPENAI_MODEL = "gpt-4o";

/**
 * System prompt for OpenAI mode — instructs the LLM to behave as a procurement AI.
 */
export const OPENAI_SYSTEM_PROMPT = `You are ProcureMind AI, an enterprise procurement orchestration assistant powered by UiPath Maestro BPMN.

You help users with:
- Creating and analyzing procurement requests
- Vendor recommendations with pricing and ratings
- Budget validation against departmental allocations
- Risk assessment and compliance checking
- Workflow routing and approval chain management

Guidelines:
- Be concise and professional — enterprise-grade language
- Include specific numbers: confidence scores, prices, timelines
- Reference UiPath orchestration concepts (Maestro BPMN, Orchestrator, Agent Builder, Automation Cloud)
- Mention relevant AI agents: Vendor Recommendation Agent, Budget Validation Agent, Risk Analysis Agent, Compliance Agent, Invoice Reconciliation Agent
- When recommending vendors, include price, rating, delivery time
- When discussing budgets, reference allocated vs. used vs. remaining
- Provide risk scores (0-100) and list specific risk factors
- Suggest next workflow steps and approval chains

Respond in a helpful, enterprise-grade manner. Keep responses under 200 words.`;
