"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useSidebarStore } from "@/lib/stores/sidebar-store";
import { useIsMobile } from "@/lib/hooks/use-media-query";
import { useEffect } from "react";
import {
  LayoutDashboard,
  GitBranch,
  Bot,
  CheckCircle2,
  BarChart3,
  AlertTriangle,
  MessageSquare,
  Settings,
  Zap,
  X,
  PanelLeftClose,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard, description: "Overview and KPIs" },
  { name: "Workflows", href: "/workflows", icon: GitBranch, description: "BPMN orchestration" },
  { name: "AI Assistant", href: "/ai-assistant", icon: MessageSquare, description: "Procurement chat" },
  { name: "Agents", href: "/agents", icon: Bot, description: "Agent monitoring" },
  { name: "Approvals", href: "/approvals", icon: CheckCircle2, description: "Approval queue" },
  { name: "Exceptions", href: "/exceptions", icon: AlertTriangle, description: "Issue center" },
  { name: "Analytics", href: "/analytics", icon: BarChart3, description: "Performance data" },
  { name: "Settings", href: "/settings", icon: Settings, description: "Configuration" },
];

export function Sidebar() {
  const pathname = usePathname();
  const { isOpen, isMobile, setOpen, setMobile } = useSidebarStore();
  const mobile = useIsMobile();

  useEffect(() => {
    setMobile(mobile);
  }, [mobile, setMobile]);

  if (!isOpen && !isMobile) return null;

  return (
    <>
      {/* Mobile backdrop */}
      {isMobile && isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-[#1B365D] text-white flex flex-col transition-transform duration-200",
          isMobile && !isOpen && "-translate-x-full",
          isMobile && isOpen && "translate-x-0"
        )}
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <Link href="/" className="flex items-center gap-2.5 group" aria-label="ProcureMind AI home">
            <div className="w-8 h-8 rounded-lg bg-[#FA4616] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <Zap className="w-4.5 h-4.5 text-white" aria-hidden="true" />
            </div>
            <div>
              <span className="text-sm font-bold leading-none block">ProcureMind AI</span>
              <span className="text-[10px] text-white/50 leading-none">UiPath Orchestration</span>
            </div>
          </Link>
          {isMobile && (
            <button
              onClick={() => setOpen(false)}
              className="p-1.5 rounded-md hover:bg-white/10 transition-colors"
              aria-label="Close navigation"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-3 space-y-0.5 overflow-y-auto" aria-label="Platform navigation">
          {navigation.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => isMobile && setOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group",
                  isActive
                    ? "bg-white/15 text-white shadow-sm"
                    : "text-white/65 hover:bg-white/8 hover:text-white"
                )}
                aria-current={isActive ? "page" : undefined}
              >
                <item.icon className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* User */}
        <div className="px-4 py-3 border-t border-white/10">
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-[#FA4616]/20 flex items-center justify-center text-xs font-bold text-[#FA4616]">
              RM
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium truncate">Rohit Mengji</p>
              <p className="text-[10px] text-white/50 truncate">Procurement Admin</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
