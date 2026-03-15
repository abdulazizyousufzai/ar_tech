export default function SkeletonLoader({ count = 4 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-md">
          <div className="aspect-square animate-shimmer" />
          <div className="p-4 space-y-3">
            <div className="h-3 w-16 rounded animate-shimmer" />
            <div className="h-5 w-3/4 rounded animate-shimmer" />
            <div className="h-4 w-20 rounded animate-shimmer" />
            <div className="flex justify-between items-center">
              <div className="h-6 w-16 rounded animate-shimmer" />
              <div className="h-9 w-24 rounded-lg animate-shimmer" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
