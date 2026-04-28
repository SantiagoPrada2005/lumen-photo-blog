import { GallerySkeleton } from "@/components/lumen/skeleton";

export default function Loading() {
  return (
    <main className="overflow-x-hidden w-full max-w-full pt-32 pb-32 px-6 lg:px-16">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-20">
          <div className="w-48 h-6 rounded-full bg-muted animate-shimmer mb-6" />
          <div className="w-96 h-16 rounded-lg bg-muted animate-shimmer mb-4" />
          <div className="w-[500px] h-5 rounded bg-muted animate-shimmer" />
        </div>
        <GallerySkeleton />
      </div>
    </main>
  );
}
