import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { ErrorBoundary } from "@/components/shared/error-boundary";

export const metadata: Metadata = {
  title: {
    template: "%s | ProcureMind AI",
    default: "Dashboard | ProcureMind AI",
  },
};

export default function PlatformLayout({ children }: { children: React.ReactNode }) {
  return (
    <ErrorBoundary>
      <AppShell>{children}</AppShell>
    </ErrorBoundary>
  );
}
