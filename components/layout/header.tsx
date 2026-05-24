"use client";

import { Bell, Search } from "lucide-react";

export function Header({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-[#E2E8F0] px-8 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-[#0F172A]">{title}</h1>
          {subtitle && <p className="text-sm text-[#64748B]">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
            <input
              type="text"
              placeholder="Search requests, vendors..."
              className="pl-9 pr-4 py-2 w-64 text-sm bg-[#F1F5F9] border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FA4616]/20"
            />
          </div>
          <button className="relative p-2 rounded-lg hover:bg-[#F1F5F9] transition-colors">
            <Bell className="w-5 h-5 text-[#64748B]" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#FA4616] rounded-full" />
          </button>
        </div>
      </div>
    </header>
  );
}
