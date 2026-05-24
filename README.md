# UiPath ProcureMind AI

> **AI-Powered Enterprise Procurement Orchestration Platform**
>
> Built for **UiPath AI Agents Hackathon — Track 2: Maestro BPMN**

![Next.js](https://img.shields.io/badge/Next.js-16.2-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue?style=flat-square&logo=typescript)
![React](https://img.shields.io/badge/React-19.2-61dafb?style=flat-square&logo=react)
![Tailwind](https://img.shields.io/badge/Tailwind-4.0-38bdf8?style=flat-square&logo=tailwindcss)

---

## Overview

ProcureMind AI is a production-grade enterprise procurement orchestration platform that demonstrates how **UiPath Maestro BPMN**, **AI Agents**, and **human-in-the-loop workflows** can transform enterprise procurement operations.

The platform orchestrates procurement requests through intelligent AI agents that handle vendor matching, budget validation, risk analysis, compliance checking, and invoice reconciliation — all coordinated via BPMN workflow automation with human approval gates.

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     ProcureMind AI Platform                      │
├─────────────────────────────────────────────────────────────────┤
│  Landing Page │ Dashboard │ Workflows │ AI Assistant │ Analytics │
├─────────────────────────────────────────────────────────────────┤
│                    UiPath Orchestration Layer                    │
│  ┌───────────┐ ┌───────────┐ ┌───────────┐ ┌───────────────┐  │
│  │  Vendor   │ │  Budget   │ │   Risk    │ │  Compliance   │  │
│  │  Agent    │ │  Agent    │ │  Agent    │ │    Agent      │  │
│  │  (94%)    │ │  (99.8%)  │ │  (97.6%)  │ │   (98.9%)    │  │
│  └───────────┘ └───────────┘ └───────────┘ └───────────────┘  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │           Invoice Reconciliation Agent (99.1%)           │   │
│  └─────────────────────────────────────────────────────────┘   │
├─────────────────────────────────────────────────────────────────┤
│                  Maestro BPMN Workflow Engine                    │
│  Request → AI Analysis → Budget → Vendor → Risk → Decision →   │
│  [Auto-Approve / Human Approval] → PO → Invoice → Complete     │
├─────────────────────────────────────────────────────────────────┤
│  SAP Ariba │ UiPath Orchestrator │ Slack │ NetSuite │ DocuSign  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Key Features

### AI Agent Orchestra
Five specialized AI agents collaborate autonomously:
- **Vendor Recommendation Agent** — Matches requests to optimal suppliers (94% confidence)
- **Budget Validation Agent** — Validates against departmental allocations (99.8% accuracy)
- **Risk Analysis Agent** — Compliance and risk scoring (97.6% success rate)
- **Compliance Agent** — SOC2, GDPR, ISO verification (98.9% accuracy)
- **Invoice Reconciliation Agent** — PO matching and reconciliation (99.1% success rate)

### BPMN Workflow Visualization
- Interactive React Flow canvas with real-time execution tracking
- Animated edge traversal showing workflow progression
- Live node status updates (completed, active, failed, pending)
- Exception path visualization with automatic rerouting
- Workflow minimap and zoom controls

### Human-in-the-Loop Orchestration
- **Budget Exception** — Workflow pauses when thresholds exceeded
- **Compliance Failure** — Routes to CISO when vendor certifications lapse
- **Approval Escalation** — Auto-escalates when SLA breached
- **AI Reroute** — Intelligent workflow rerouting on anomaly detection

### Live Demo Mode
Interactive buttons that trigger real-time orchestration scenarios:
- Trigger Budget Exception → Watch workflow pause at Budget node
- Trigger Compliance Failure → See exception handler activate
- Trigger Approval Escalation → Observe SLA-driven escalation
- Simulate AI Reroute → Watch duplicate detection reroute

### Enterprise Dashboard
- 6 KPIs with real-time change indicators
- SLA compliance monitoring (4 active SLAs)
- Live orchestration activity feed with event classification
- Procurement request pipeline with AI confidence scores

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16.2 (App Router, Turbopack) |
| Language | TypeScript 5.8 (strict mode) |
| UI | React 19.2, Tailwind CSS v4 |
| State | Zustand 4.x |
| Workflow | @xyflow/react 12.x (React Flow) |
| Charts | Recharts 3.x |
| Components | Radix UI primitives, CVA variants |
| Animations | Framer Motion 12.x |
| Validation | Zod schemas |
| Icons | Lucide React |

---

## UiPath Alignment

This platform demonstrates UiPath orchestration principles:

- **UiPath Maestro BPMN** — Full BPMN workflow visualization with orchestration gateways
- **UiPath Orchestrator** — Centralized process coordination and monitoring
- **UiPath Agent Builder** — AI agent configuration and performance tracking
- **Automation Cloud** — Cloud-native automation execution
- **Coding Agents** — AI-powered decision-making at each workflow node
- **Human-in-the-Loop** — Intelligent escalation and approval workflows

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm or pnpm

### Installation

```bash
git clone https://github.com/your-repo/uipath-procuremind-ai.git
cd uipath-procuremind-ai
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you'll land on the marketing page. Click "Launch Platform" to enter the dashboard.

### Production Build

```bash
npm run build
npm start
```

### Deploy to Vercel

```bash
npx vercel --prod
```

---

## Project Structure

```
app/
├── page.tsx                  # Marketing landing page
├── sitemap.ts                # SEO sitemap
├── (platform)/
│   ├── layout.tsx            # Platform shell with sidebar
│   ├── dashboard/page.tsx    # Command center with demo triggers
│   ├── workflows/page.tsx    # BPMN canvas (key page)
│   ├── ai-assistant/page.tsx # AI procurement chat
│   ├── agents/page.tsx       # Agent monitoring
│   ├── approvals/page.tsx    # Approval queue
│   ├── exceptions/page.tsx   # Exception center
│   ├── analytics/page.tsx    # Performance dashboards
│   └── settings/page.tsx     # Configuration
├── api/
│   ├── procurement/route.ts  # REST API
│   └── agents/route.ts       # Agent API
components/
├── ui/                       # Design system primitives
├── layout/                   # Shell, sidebar, header
└── shared/                   # Error boundary
lib/
├── data/                     # Mock data & AI engine
├── stores/                   # Zustand (demo, sidebar, toast)
├── hooks/                    # Custom React hooks
├── types/                    # TypeScript type system
├── validators/               # Zod schemas
└── utils.ts                  # Utility functions
```

---

## Accessibility

- WCAG 2.2 AA compliant
- Semantic HTML with proper heading hierarchy
- Full keyboard navigation
- Screen reader support (ARIA labels, live regions)
- Visible focus states
- Reduced motion support (`prefers-reduced-motion`)
- Color contrast validated
- Skip-to-content link

---

## Performance

- Static generation for all pages (ISR-ready)
- Turbopack for instant dev server
- Zero client-side JS for marketing page (hydration optimized)
- Optimized font loading (Geist, `display: swap`)
- Code splitting per route
- Responsive images ready

---

## Demo Walkthrough

1. **Landing Page** → Enterprise marketing with UiPath branding
2. **Dashboard** → Click demo trigger buttons to simulate scenarios
3. **Workflows** → Watch BPMN nodes change state in real-time
4. **AI Assistant** → Type procurement requests for AI analysis
5. **Approvals** → Approve/reject with AI recommendations
6. **Analytics** → View procurement performance metrics

---

## License

MIT — Built for UiPath AI Agents Hackathon 2026
