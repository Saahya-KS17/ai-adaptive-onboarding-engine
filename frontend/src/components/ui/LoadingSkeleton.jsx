function Bone({ className = '' }) {
  return <div className={`skeleton-bone ${className}`} />;
}

export function SkeletonCard() {
  return (
    <div className="glass-card p-6 space-y-4">
      <Bone className="h-4 w-1/3 rounded-lg" />
      <Bone className="h-3 w-2/3 rounded-lg" />
      <Bone className="h-3 w-1/2 rounded-lg" />
      <div className="flex gap-2 pt-2">
        <Bone className="h-6 w-16 rounded-full" />
        <Bone className="h-6 w-16 rounded-full" />
      </div>
    </div>
  );
}

export function SkeletonGrid({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: count }).map((_, i) => <SkeletonCard key={i} />)}
    </div>
  );
}

export function SkeletonText({ lines = 3 }) {
  const widths = ['w-full', 'w-5/6', 'w-4/6', 'w-3/4', 'w-2/3'];
  return (
    <div className="space-y-2">
      {Array.from({ length: lines }).map((_, i) => (
        <Bone key={i} className={`h-3 ${widths[i % widths.length]} rounded-lg`} />
      ))}
    </div>
  );
}
