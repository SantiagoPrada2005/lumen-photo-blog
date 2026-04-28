export default function CategoryLoading() {
  return (
    <main className="overflow-x-hidden w-full max-w-full pt-32 pb-32 px-6 lg:px-16">
      <div className="max-w-[1400px] mx-auto">
        <div className="w-36 h-5 rounded bg-muted animate-shimmer mb-8" />
        <div className="flex gap-2 mb-16 overflow-x-auto">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex-shrink-0 w-24 h-9 rounded-full bg-muted animate-shimmer" />
          ))}
        </div>
        <div className="w-64 h-12 rounded bg-muted animate-shimmer mb-4" />
        <div className="w-96 h-6 rounded bg-muted animate-shimmer mb-12" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-[1.5rem] bg-muted animate-shimmer aspect-[4/5]" />
          ))}
        </div>
      </div>
    </main>
  );
}
