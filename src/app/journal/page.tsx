import Image from "next/image";
import Link from "next/link";
import { getAllJournalEntries } from "@/lib/data/journal";
import { Calendar } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Journal — LUMEN",
  description: "Stories from the frontiers of fine art photography.",
};

export default async function JournalPage() {
  const entries = await getAllJournalEntries();

  return (
    <main id="main-content" className="overflow-x-hidden w-full max-w-full">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-16 pt-32 pb-32">
        <div className="mb-20">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-muted/30 text-gold text-xs font-medium tracking-[0.2em] uppercase font-sans mb-6">
            Stories & Essays
          </span>
          <h1 className="font-heading text-5xl md:text-7xl tracking-tight text-balance">
            The <span className="text-gold italic">Journal</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-[55ch] leading-relaxed">
            Long-form writing from our photographers. Essays on craft,
            philosophy, and the moments behind the images.
          </p>
        </div>

        {entries.length === 0 ? (
          <div className="text-center py-32">
            <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-gold-muted/20 flex items-center justify-center">
              <Calendar className="size-8 text-gold/40" weight="light" />
            </div>
            <p className="text-xl text-muted-foreground font-heading mb-2">The journal is being written</p>
            <p className="text-sm text-muted-foreground/60 font-sans max-w-[40ch] mx-auto">
              Our photographers are gathering their thoughts. Subscribe to be notified when new essays are published.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {entries.map((entry) => (
              <Link
                key={entry.slug}
                href={`/journal/${entry.slug}`}
                className="group block"
              >
                <article>
                  <div className="p-1.5 rounded-[1.5rem] bg-secondary/30 ring-1 ring-border/50 group-hover:ring-gold-muted/50 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] mb-5">
                    <div className="overflow-hidden rounded-[calc(1.5rem-0.375rem)] aspect-[3/2] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
                      <Image
                        src={entry.coverImage}
                        alt={entry.title}
                        width={entry.coverWidth}
                        height={entry.coverHeight}
                        className="w-full h-full object-cover transition-all duration-1000 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    </div>
                  </div>
                  <span className="text-xs font-medium tracking-[0.15em] uppercase text-gold font-sans">
                    {entry.category}
                  </span>
                  <h2 className="mt-2 font-heading text-xl font-semibold tracking-tight text-foreground group-hover:text-gold transition-colors duration-300">
                    {entry.title}
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed font-sans line-clamp-2">
                    {entry.excerpt}
                  </p>
                  <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground font-sans">
                    <span>{entry.author}</span>
                    <span>&middot;</span>
                    <span>{entry.date}</span>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
