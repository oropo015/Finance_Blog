export default function PostCardSkeleton({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <div className="flex gap-4 py-5 border-b border-gray-50 animate-pulse" aria-hidden="true">
        <div className="w-20 h-20 rounded-xl bg-gray-100 flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="h-3 bg-gray-100 rounded-full w-16" />
          <div className="h-4 bg-gray-100 rounded-full w-full" />
          <div className="h-4 bg-gray-100 rounded-full w-3/4" />
          <div className="h-3 bg-gray-100 rounded-full w-24" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden animate-pulse" aria-hidden="true">
      <div className="aspect-video bg-gray-100" />
      <div className="p-5 space-y-3">
        <div className="h-3 bg-gray-100 rounded-full w-20" />
        <div className="h-5 bg-gray-100 rounded-full w-full" />
        <div className="h-5 bg-gray-100 rounded-full w-4/5" />
        <div className="h-3 bg-gray-100 rounded-full w-full" />
        <div className="h-3 bg-gray-100 rounded-full w-2/3" />
        <div className="flex gap-2 pt-2">
          <div className="h-3 bg-gray-100 rounded-full w-24" />
          <div className="h-3 bg-gray-100 rounded-full w-16" />
        </div>
      </div>
    </div>
  );
}
