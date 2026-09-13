// Reusable shimmer skeleton components for all pages

/** A single shimmer block */
export function Shimmer({ className = '' }: { className?: string }) {
  return (
    <div className={`bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:400%_100%] animate-shimmer rounded ${className}`} />
  );
}

/** Skeleton for a property card (used in Properties page & Home page) */
export function PropertyCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-brand-tan/30">
      <Shimmer className="aspect-[4/3] rounded-xl mb-5 w-full" />
      <div className="flex items-center justify-between mb-3">
        <Shimmer className="h-3 w-28" />
        <Shimmer className="h-5 w-16 rounded" />
      </div>
      <Shimmer className="h-5 w-3/4 mb-4" />
      <div className="h-4 mb-6" />
      <div className="flex items-center justify-between pt-4 border-t border-brand-tan/50">
        <Shimmer className="h-9 w-24 rounded-lg" />
        <Shimmer className="h-5 w-20" />
      </div>
    </div>
  );
}

/** Skeleton for a project card (used in Projects page) */
export function ProjectCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200">
      <Shimmer className="aspect-[16/9] w-full" />
      <div className="p-8">
        <Shimmer className="h-3 w-24 mb-3" />
        <Shimmer className="h-8 w-3/4 mb-4" />
        <Shimmer className="h-4 w-32 mb-8" />
        <Shimmer className="h-12 w-full rounded-lg" />
      </div>
    </div>
  );
}

/** Skeleton for the Property Details page */
export function PropertyDetailsSkeleton() {
  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Hero */}
      <Shimmer className="h-[40vh] md:h-[60vh] w-full rounded-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-slate-50 p-4 rounded-xl">
                  <Shimmer className="h-3 w-16 mb-2" />
                  <Shimmer className="h-5 w-20" />
                </div>
              ))}
            </div>
            <Shimmer className="h-6 w-40" />
            <Shimmer className="h-4 w-full" />
            <Shimmer className="h-4 w-5/6" />
            <Shimmer className="h-4 w-4/6" />
          </div>
          <div className="space-y-4">
            <Shimmer className="h-48 w-full rounded-xl" />
            <Shimmer className="h-12 w-full rounded-lg" />
            <Shimmer className="h-12 w-full rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Skeleton for the Project Details page */
export function ProjectDetailsSkeleton() {
  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Hero */}
      <Shimmer className="h-[40vh] md:h-[60vh] w-full rounded-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <Shimmer className="h-6 w-40 mb-3" />
              <Shimmer className="h-4 w-full mb-2" />
              <Shimmer className="h-4 w-5/6" />
            </div>
            <div>
              <Shimmer className="h-6 w-48 mb-4" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[...Array(6)].map((_, i) => (
                  <Shimmer key={i} className="h-14 rounded-xl" />
                ))}
              </div>
            </div>
          </div>
          <div>
            <Shimmer className="h-56 w-full rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Skeleton for home page featured property cards */
export function HomeFeaturedSkeleton() {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-brand-tan/30">
      <Shimmer className="aspect-[4/3] rounded-xl mb-4 w-full" />
      <Shimmer className="h-3 w-24 mb-2" />
      <Shimmer className="h-5 w-3/4 mb-4" />
      <div className="flex justify-between pt-3 border-t border-brand-tan/40">
        <Shimmer className="h-8 w-20 rounded-lg" />
        <Shimmer className="h-5 w-16" />
      </div>
    </div>
  );
}
