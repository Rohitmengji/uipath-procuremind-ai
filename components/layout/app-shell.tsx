"use client";

import { Sidebar } from "./sidebar";
import { useSidebarStore } from "@/lib/stores/sidebar-store";
import { useToastStore } from "@/lib/stores/toast-store";
import { Toast, ToastContainer } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: React.ReactNode }) {
  const { isOpen, isMobile } = useSidebarStore();
  const { toasts, removeToast } = useToastStore();

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main
        id="main-content"
        className={cn(
          "flex-1 min-w-0 transition-[margin] duration-200",
          !isMobile && isOpen && "ml-64",
          !isMobile && !isOpen && "ml-0"
        )}
        role="main"
      >
        {children}
      </main>

      {/* Toast notifications */}
      <ToastContainer>
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            title={toast.title}
            description={toast.description}
            variant={toast.variant}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </ToastContainer>
    </div>
  );
}
