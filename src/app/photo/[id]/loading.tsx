export default function PhotoLoading() {
  return (
    <main className="overflow-x-hidden w-full max-w-full pt-32 pb-24 px-6 lg:px-16">
      <div className="max-w-[1400px] mx-auto">
        <div className="w-36 h-5 rounded bg-muted animate-shimmer mb-12" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          <div className="lg:col-span-8">
            <div className="rounded-[2rem] bg-muted animate-shimmer aspect-[4/3]" />
          </div>
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="w-24 h-6 rounded-full bg-muted animate-shimmer" />
            <div className="w-64 h-10 rounded bg-muted animate-shimmer" />
            <div className="w-48 h-6 rounded bg-muted animate-shimmer" />
            <div className="flex gap-4">
              <div className="w-20 h-4 rounded bg-muted animate-shimmer" />
              <div className="w-20 h-4 rounded bg-muted animate-shimmer" />
              <div className="w-20 h-4 rounded bg-muted animate-shimmer" />
            </div>
            <div className="w-full h-20 rounded bg-muted animate-shimmer" />
          </div>
        </div>
      </div>
    </main>
  );
}
