"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Bot,
  Workflow,
  Shield,
  Zap,
  BarChart3,
  Users,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Globe,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useReducedMotion } from "@/lib/hooks/use-media-query";

const features = [
  {
    icon: Bot,
    title: "AI Agent Orchestra",
    description: "Five specialized AI agents collaborate autonomously — vendor matching, budget validation, risk analysis, compliance, and invoice reconciliation.",
    color: "#FA4616",
  },
  {
    icon: Workflow,
    title: "BPMN Workflow Engine",
    description: "Visual BPMN workflow designer with UiPath-powered orchestration. Full visibility into process execution and bottlenecks.",
    color: "#1B365D",
  },
  {
    icon: Shield,
    title: "Human-in-the-Loop",
    description: "AI handles routine decisions. Humans approve high-value or complex requests. Exceptions route intelligently to the right person.",
    color: "#10B981",
  },
  {
    icon: Zap,
    title: "Intelligent Automation",
    description: "72% automation rate out of the box. Self-learning AI improves routing and recommendations with each transaction.",
    color: "#F59E0B",
  },
  {
    icon: BarChart3,
    title: "Real-Time Analytics",
    description: "Comprehensive dashboards with spend analytics, agent performance metrics, and predictive cost savings insights.",
    color: "#00B4D8",
  },
  {
    icon: Globe,
    title: "Exception Intelligence",
    description: "AI-detected anomalies with automated workflow rerouting. Budget overruns, compliance risks, and duplicates caught automatically.",
    color: "#8B5CF6",
  },
];

const stats = [
  { value: "72%", label: "Automation Rate" },
  { value: "$1.24M", label: "Cost Savings" },
  { value: "4.2 days", label: "Avg Processing" },
  { value: "99.8%", label: "Agent Uptime" },
];

export default function LandingPage() {
  const reducedMotion = useReducedMotion();
  const dur = reducedMotion ? 0 : 0.5;

  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      {/* Nav */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FA4616] to-[#1B365D] flex items-center justify-center" aria-hidden="true">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="text-base font-bold text-[#0F172A]">ProcureMind AI</span>
          </div>
          <nav className="hidden sm:flex items-center gap-6 text-xs font-medium text-[#64748B]">
            <a href="#features" className="hover:text-[#0F172A] transition-colors">Features</a>
            <a href="#stats" className="hover:text-[#0F172A] transition-colors">Results</a>
          </nav>
          <Link href="/dashboard">
            <Button size="sm">
              Launch Platform <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur }}>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FA4616]/10 text-[#FA4616] text-[11px] font-semibold rounded-full mb-6">
                <Sparkles className="w-3 h-3" aria-hidden="true" />
                UiPath Maestro BPMN — Track 2 Hackathon
              </span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur, delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0F172A] leading-tight"
            >
              Enterprise Procurement{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FA4616] to-[#1B365D]">
                Orchestrated by AI
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur, delay: 0.2 }}
              className="mt-5 text-base sm:text-lg text-[#64748B] max-w-2xl mx-auto leading-relaxed"
            >
              Transform procurement with intelligent AI agents, BPMN workflow automation, and human-in-the-loop approvals. Powered by UiPath orchestration principles.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur, delay: 0.3 }}
              className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3"
            >
              <Link href="/dashboard">
                <Button size="lg">
                  Open Platform <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/workflows">
                <Button variant="outline" size="lg">
                  View Workflows
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
        {/* Gradient background */}
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-b from-[#FA4616]/5 to-transparent blur-3xl" />
        </div>
      </section>

      {/* Stats */}
      <section id="stats" className="border-y border-[#E2E8F0] bg-[#F8FAFC]" aria-labelledby="stats-heading">
        <h2 id="stats-heading" className="sr-only">Platform Statistics</h2>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: dur }}
                className="text-center"
              >
                <p className="text-2xl sm:text-3xl font-bold text-[#0F172A]">{stat.value}</p>
                <p className="text-xs text-[#64748B] mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-16 sm:py-24" aria-labelledby="features-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 id="features-heading" className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
              Intelligent Procurement Platform
            </h2>
            <p className="mt-3 text-sm text-[#64748B] max-w-xl mx-auto">
              End-to-end procurement automation with AI agents that learn, adapt, and collaborate.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat, i) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: dur }}
                className="p-5 border border-[#E2E8F0] rounded-xl hover:border-[#FA4616]/30 hover:shadow-sm transition-all group"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${feat.color}12` }}
                  aria-hidden="true"
                >
                  <feat.icon className="w-5 h-5" style={{ color: feat.color }} />
                </div>
                <h3 className="text-sm font-semibold text-[#0F172A] mb-2">{feat.title}</h3>
                <p className="text-xs text-[#64748B] leading-relaxed">{feat.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-[#1B365D] to-[#0F172A]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">
            Ready to Transform Your Procurement?
          </h2>
          <p className="text-sm text-white/60 mb-8 max-w-lg mx-auto">
            Experience AI-orchestrated procurement that reduces costs, accelerates approvals, and eliminates exceptions.
          </p>
          <Link href="/dashboard">
            <Button size="lg" className="bg-[#FA4616] hover:bg-[#E03E13] text-white border-0">
              Get Started <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E2E8F0] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-gradient-to-br from-[#FA4616] to-[#1B365D] flex items-center justify-center" aria-hidden="true">
              <Sparkles className="w-3 h-3 text-white" />
            </div>
            <span className="text-xs font-semibold text-[#0F172A]">ProcureMind AI</span>
          </div>
          <p className="text-[10px] text-[#64748B]">
            Built for UiPath AI Agents Hackathon — Track 2: Maestro BPMN
          </p>
        </div>
      </footer>
    </div>
  );
}
