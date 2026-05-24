"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";
import { X, CheckCircle2, AlertTriangle, Info, XCircle } from "lucide-react";

const toastVariants = cva(
  "pointer-events-auto relative flex w-full items-center gap-3 overflow-hidden rounded-lg border p-4 shadow-lg transition-all",
  {
    variants: {
      variant: {
        default: "bg-white border-[#E2E8F0] text-[#0F172A]",
        success: "bg-white border-[#10B981]/30 text-[#0F172A]",
        warning: "bg-white border-[#F59E0B]/30 text-[#0F172A]",
        error: "bg-white border-[#EF4444]/30 text-[#0F172A]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

const iconMap = {
  default: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  error: XCircle,
};

const colorMap = {
  default: "#3B82F6",
  success: "#10B981",
  warning: "#F59E0B",
  error: "#EF4444",
};

interface ToastProps extends VariantProps<typeof toastVariants> {
  title: string;
  description?: string;
  onClose?: () => void;
  className?: string;
}

export function Toast({ title, description, variant = "default", onClose, className }: ToastProps) {
  const Icon = iconMap[variant ?? "default"];
  const color = colorMap[variant ?? "default"];

  return (
    <div className={cn(toastVariants({ variant }), className)} role="alert" aria-live="polite">
      <Icon className="w-5 h-5 shrink-0" style={{ color }} />
      <div className="flex-1">
        <p className="text-sm font-medium">{title}</p>
        {description && <p className="text-xs text-[#64748B] mt-0.5">{description}</p>}
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="p-1 rounded-md hover:bg-[#F1F5F9] transition-colors"
          aria-label="Dismiss notification"
        >
          <X className="w-4 h-4 text-[#94A3B8]" />
        </button>
      )}
    </div>
  );
}

export function ToastContainer({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 w-96 max-w-[calc(100vw-2rem)]"
      aria-label="Notifications"
      role="region"
    >
      {children}
    </div>
  );
}
