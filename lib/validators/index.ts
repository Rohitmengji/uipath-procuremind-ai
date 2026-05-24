import { z } from "zod";

export const procurementRequestSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters").max(100),
  description: z.string().min(10, "Description must be at least 10 characters").max(500),
  amount: z.number().positive("Amount must be positive").max(10_000_000),
  category: z.enum(["Hardware", "Software", "Cloud Services", "Professional Services", "Furniture", "Other"]),
  priority: z.enum(["low", "medium", "high", "critical"]),
  vendor: z.string().optional(),
  department: z.string().min(1, "Department is required"),
});

export const aiMessageSchema = z.object({
  content: z.string().min(1).max(2000),
});

export const approvalActionSchema = z.object({
  requestId: z.string().uuid(),
  action: z.enum(["approve", "reject", "escalate"]),
  notes: z.string().max(500).optional(),
});

export type ProcurementRequestInput = z.infer<typeof procurementRequestSchema>;
export type AiMessageInput = z.infer<typeof aiMessageSchema>;
export type ApprovalActionInput = z.infer<typeof approvalActionSchema>;
