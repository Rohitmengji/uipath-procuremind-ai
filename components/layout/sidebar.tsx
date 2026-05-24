"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  GitBranch,
  Bot,
  CheckCircle2,
  BarChart3,
  AlertTriangle,
  MessageSquare,
  Zap,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Workflows", href: "/workflows", icon: GitBranch },
  { name: "AI Assistant", href: "/ai-assistant", icon: MessageSquare },
  { name: "Agents", href: "/agents", icon: Bot },
  { name: "Approvals", href: "/approvals", icon: CheckCircle2 },
  { name: "Exceptions", href: "/exceptions", icon: AlertTriangle },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-50 w-64 bg-[#1B365D] text-white flex flex-col">
      <div className="flex items-center gap-2 px-6 py-5 border-b border-white/10">
        <div className="w-8 h-8 rounded-lg bg-[#FA4616] flex items-center justify-center">
          <Zap className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-sm font-bold leading-tight">ProcureMind AI</h1>
          <p className="text-[10px] text-white/60">UiPath Orchestration</p>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                isActive
                  ? "bg-white/15 text-white"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              )}
            >
              <item.icon className="w-5 h-5 shrink-0" />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="px-4 py-4 border-t border-white/10">
        <div className="flex items-center gap-3 px-2">
          <div className="w-8 h-8 rounded-full bg-[#FA4616]/20 flex items-center justify-center text-xs font-bold text-[#FA4616]">
            RM
          </div>
          <div>
            <p className="text-xs font-medium">Rohit Mengji</p>
            <p className="text-[10px] text-white/50">Procurement Admin</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
