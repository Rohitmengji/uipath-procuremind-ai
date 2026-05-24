"use client";

import { Bell, Menu, Search } from "lucide-react";
import { useSidebarStore } from "@/lib/stores/sidebar-store";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export function Header({ title, subtitle }: HeaderProps) {
  const { isMobile, toggle } = useSidebarStore();

  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-[#E2E8F0]">
      <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 h-14 sm:h-16">
        <div className="flex items-center gap-3">
          {isMobile && (
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={toggle}
              aria-label="Toggle navigation menu"
              className="lg:hidden"
            >
              <Menu className="w-5 h-5" />
            </Button>
          )}
          <div>
            <h1 className="text-base sm:text-lg font-bold text-[#0F172A]">{title}</h1>
            {subtitle && (
              <p className="text-xs text-[#64748B] hidden sm:block">{subtitle}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Search — hidden on mobile */}
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" aria-hidden="true" />
            <input
              type="search"
              placeholder="Search requests, vendors..."
              className="pl-9 pr-4 py-2 w-56 lg:w-64 text-sm bg-[#F1F5F9] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FA4616]/20 transition-all"
              aria-label="Search procurement requests and vendors"
            />
          </div>

          {/* Notifications */}
          <Button
            variant="ghost"
            size="icon"
            aria-label="View notifications (3 unread)"
            className="relative"
          >
            <Bell className="w-[18px] h-[18px] text-[#64748B]" />
            <span
              className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#FA4616] rounded-full"
              aria-hidden="true"
            />
          </Button>
        </div>
      </div>
    </header>
  );
}
