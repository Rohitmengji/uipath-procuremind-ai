export { CardSkeleton } from "@/components/ui/skeleton";

export default function DashboardLoading() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6" aria-label="Loading dashboard">
      {/* Header skeleton */}
      <div className="h-16 shimmer rounded-lg" />
      {/* KPI cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-28 bg-white rounded-xl border border-[#E2E8F0] overflow-hidden">
            <div className="h-full shimmer" />
          </div>
        ))}
      </div>
      {/* Main content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="h-32 bg-white rounded-xl border border-[#E2E8F0] overflow-hidden"><div className="h-full shimmer" /></div>
          <div className="h-80 bg-white rounded-xl border border-[#E2E8F0] overflow-hidden"><div className="h-full shimmer" /></div>
        </div>
        <div className="space-y-6">
          <div className="h-48 bg-white rounded-xl border border-[#E2E8F0] overflow-hidden"><div className="h-full shimmer" /></div>
          <div className="h-64 bg-white rounded-xl border border-[#E2E8F0] overflow-hidden"><div className="h-full shimmer" /></div>
        </div>
      </div>
    </div>
  );
}
