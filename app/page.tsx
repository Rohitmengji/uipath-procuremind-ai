"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Zap,
  GitBranch,
  Bot,
  Shield,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  Workflow,
} from "lucide-react";

const features = [
  {
    icon: Bot,
    title: "AI Agents",
    description: "Intelligent agents for vendor recommendation, budget validation, and risk analysis",
  },
  {
    icon: GitBranch,
    title: "BPMN Orchestration",
    description: "Visual workflow automation with decision nodes, exception routes, and human approvals",
  },
  {
    icon: Shield,
    title: "Exception Handling",
    description: "AI-powered detection of budget overruns, compliance risks, and vendor mismatches",
  },
  {
    icon: Workflow,
    title: "UiPath Automation",
    description: "Purchase order generation, invoice reconciliation, and automated approval routing",
  },
  {
    icon: CheckCircle2,
    title: "Human-in-the-Loop",
    description: "Smart escalation to human approvers with AI recommendations and risk scoring",
  },
  {
    icon: BarChart3,
    title: "Enterprise Analytics",
    description: "Real-time KPIs, cost savings tracking, and automation rate monitoring",
  },
];

const stats = [
  { value: "72%", label: "Faster Approvals" },
  { value: "40%", label: "Reduced Manual Ops" },
  { value: "60%", label: "Fewer Exceptions" },
  { value: "$1.2M", label: "Cost Savings" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1B365D] via-[#1B365D] to-[#0F172A]">
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-30" />

        <nav className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FA4616] flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-white font-bold text-lg">ProcureMind AI</span>
              <span className="text-white/40 text-xs ml-2">by UiPath</span>
            </div>
          </div>
          <Link
            href="/dashboard"
            className="px-5 py-2.5 bg-[#FA4616] text-white text-sm font-semibold rounded-lg hover:bg-[#e03d12] transition-colors"
          >
            Open Platform
          </Link>
        </nav>

        <div className="relative z-10 max-w-7xl mx-auto px-8 pt-20 pb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/80 text-xs font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
              UiPath Maestro BPMN — Track 2
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
              AI-Powered Enterprise{" "}
              <span className="text-[#FA4616]">Procurement</span>{" "}
              Orchestration
            </h1>
            <p className="text-xl text-white/70 leading-relaxed mb-10 max-w-2xl">
              Intelligent agents, BPMN workflow automation, and human-in-the-loop
              approvals — transforming procurement from weeks to hours.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#FA4616] text-white font-semibold rounded-lg hover:bg-[#e03d12] transition-colors"
              >
                Launch Dashboard
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/workflows"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 border border-white/20 text-white font-semibold rounded-lg hover:bg-white/20 transition-colors"
              >
                View Workflows
                <GitBranch className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Stats */}
      <section className="relative z-10 max-w-7xl mx-auto px-8 -mt-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-xl p-6 shadow-lg shadow-black/5 text-center"
            >
              <p className="text-3xl font-bold text-[#FA4616]">{stat.value}</p>
              <p className="text-sm text-[#64748B] mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Features */}
      <section className="relative z-10 max-w-7xl mx-auto px-8 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-white mb-4">
            Enterprise-Grade Procurement Automation
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Combining AI intelligence with UiPath orchestration to deliver
            end-to-end procurement workflow automation
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-[#FA4616]/20 flex items-center justify-center mb-4">
                <feature.icon className="w-5 h-5 text-[#FA4616]" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-white/60 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Architecture Flow */}
      <section className="relative z-10 max-w-7xl mx-auto px-8 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white/5 border border-white/10 rounded-2xl p-8 md:p-12"
        >
          <h3 className="text-2xl font-bold text-white mb-8 text-center">
            Orchestration Flow
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
            {[
              "Request Intake",
              "AI Analysis",
              "Budget Validation",
              "Vendor Selection",
              "Risk Assessment",
              "Approval Routing",
              "PO Generation",
              "Invoice Reconciliation",
              "Complete",
            ].map((step, i) => (
              <div key={step} className="flex items-center gap-3">
                <div className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white/90 font-medium">
                  {step}
                </div>
                {i < 8 && <ArrowRight className="w-4 h-4 text-[#FA4616]" />}
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      <footer className="relative z-10 border-t border-white/10 py-8">
        <div className="max-w-7xl mx-auto px-8 flex items-center justify-between">
          <p className="text-sm text-white/40">
            UiPath ProcureMind AI — Hackathon 2026
          </p>
          <p className="text-sm text-white/40">
            Track 2: UiPath Maestro BPMN
          </p>
        </div>
      </footer>
    </div>
  );
}
