export { CardSkeleton } from "@/components/ui/skeleton";

export default function DashboardLoading() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 animate-pulse" aria-label="Loading dashboard">
      {/* Header skeleton */}
      <div className="h-16 bg-[#E2E8F0] rounded-lg" />
      {/* KPI cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-28 bg-white rounded-xl border border-[#E2E8F0]" />
        ))}
      </div>
      {/* Table skeleton */}
      <div className="h-96 bg-white rounded-xl border border-[#E2E8F0]" />
    </div>
  );
}
