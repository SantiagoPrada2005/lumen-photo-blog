import { cn } from "@/lib/utils";

export function Skeleton({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <div className={cn("animate-shimmer rounded-lg bg-muted/50", className)} style={style} />
  );
}

export function SkeletonCard({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <Skeleton className="w-full aspect-[4/5] rounded-[1.5rem]" />
      <Skeleton className="h-4 w-2/3" />
      <Skeleton className="h-3 w-1/2" />
    </div>
  );
}

export function SkeletonText({ lines = 3, className }: { lines?: number; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          className="h-4 rounded"
          style={{ width: i === lines - 1 ? "60%" : "100%" }}
        />
      ))}
    </div>
  );
}

export function SkeletonImage({ aspect = "4/5", className }: { aspect?: string; className?: string }) {
  return (
    <Skeleton
      className={cn("w-full rounded-[1.5rem]", className)}
      style={{ aspectRatio: aspect }}
    />
  );
}

export function GallerySkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 auto-rows-[minmax(240px,auto)] gap-4 md:gap-6">
      {[
        "md:col-span-4 md:row-span-2",
        "md:col-span-3 md:row-span-1",
        "md:col-span-5 md:row-span-1",
        "md:col-span-5 md:row-span-1",
        "md:col-span-3 md:row-span-1",
        "md:col-span-3 md:row-span-2",
        "md:col-span-5 md:row-span-1",
        "md:col-span-4 md:row-span-2",
        "md:col-span-3 md:row-span-1",
        "md:col-span-5 md:row-span-1",
        "md:col-span-5 md:row-span-1",
        "md:col-span-3 md:row-span-1",
      ].map((span, i) => (
        <div key={i} className={span}>
          <div className="p-1.5 rounded-[1.5rem] bg-secondary/30 ring-1 ring-border/50">
            <Skeleton className="w-full h-full min-h-[200px] rounded-[calc(1.5rem-0.375rem)]" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function JournalSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="flex flex-col gap-4">
          <Skeleton className="w-full aspect-[3/2] rounded-[1.5rem]" />
          <Skeleton className="h-3 w-1/3 rounded" />
          <Skeleton className="h-5 w-full rounded" />
          <Skeleton className="h-4 w-3/4 rounded" />
        </div>
      ))}
    </div>
  );
}
