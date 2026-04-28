export default function JournalLoading() {
  return (
    <main className="overflow-x-hidden w-full max-w-full pt-32 pb-32 px-6 lg:px-16">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-20">
          <div className="w-40 h-6 rounded-full bg-muted animate-shimmer mb-6" />
          <div className="w-80 h-16 rounded-lg bg-muted animate-shimmer mb-4" />
          <div className="w-[500px] h-5 rounded bg-muted animate-shimmer" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i}>
              <div className="rounded-[1.5rem] bg-muted animate-shimmer aspect-[3/2] mb-4" />
              <div className="w-24 h-4 rounded bg-muted animate-shimmer mb-2" />
              <div className="w-48 h-6 rounded bg-muted animate-shimmer mb-2" />
              <div className="w-full h-4 rounded bg-muted animate-shimmer" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
