"use client";

import { useState, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MagnifyingGlass, Image as ImageIcon, Article } from "@phosphor-icons/react";
import { Suspense } from "react";

interface SearchResult {
  type: "photo" | "journal";
  title: string;
  subtitle: string;
  href: string;
  image?: string;
  width?: number;
  height?: number;
}

function SearchContent() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") || "";
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const fetchedFor = useRef<string | null>(null);

  useEffect(() => {
    if (q.length < 2) return;

    let cancelled = false;
    if (fetchedFor.current !== q) {
      setLoading(true);
      fetchedFor.current = q;
    }

    async function fetchResults() {
      try {
        const [photoRes, journalRes] = await Promise.all([
          fetch(`/api/photos?q=${encodeURIComponent(q)}`),
          fetch(`/api/journal?q=${encodeURIComponent(q)}`),
        ]);
        if (cancelled || fetchedFor.current !== q) return;
        const photos: { id: string; title: string; artist: string; src: string; width: number; height: number }[] = await photoRes.json();
        const journals: { slug: string; title: string; author: string; coverImage: string; coverWidth: number; coverHeight: number }[] = await journalRes.json();

        setResults([
          ...photos.map((p) => ({ type: "photo" as const, title: p.title, subtitle: p.artist, href: `/photo/${p.id}`, image: p.src, width: p.width, height: p.height })),
          ...journals.map((j) => ({ type: "journal" as const, title: j.title, subtitle: j.author, href: `/journal/${j.slug}`, image: j.coverImage, width: j.coverWidth, height: j.coverHeight })),
        ]);
      } catch {
        // Silent
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchResults();

    return () => { cancelled = true; };
  }, [q]);

  const isEmptyQuery = q.length < 2;
  const showEmptyState = !loading && q.length >= 2 && results.length === 0;
  const showResults = !loading && results.length > 0;

  return (
    <main id="main-content" className="overflow-x-hidden w-full max-w-full">
      <div className="max-w-[900px] mx-auto px-6 lg:px-16 pt-32 pb-32">
        <h1 className="font-heading text-4xl md:text-6xl tracking-tight mb-2">
          Search results
        </h1>
        <p className="text-lg text-muted-foreground mb-12 font-sans">
          {q ? `Showing results for "${q}"` : "Enter a search term to find photos and articles"}
        </p>

        {loading && (
          <div className="text-center py-16 text-sm text-muted-foreground font-sans">Searching...</div>
        )}

        {showEmptyState && (
          <div className="text-center py-16">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
              <MagnifyingGlass className="size-6 text-muted-foreground" weight="light" />
            </div>
            <p className="text-lg text-muted-foreground font-heading mb-2">No results found</p>
            <p className="text-sm text-muted-foreground/60 font-sans">Try a different search term</p>
          </div>
        )}

        {showResults && (
          <div className="flex flex-col gap-4">
            {results.map((r, i) => (
              <Link
                key={i}
                href={r.href}
                className="group flex items-center gap-5 p-4 rounded-2xl bg-card border border-border hover:border-gold-muted/50 hover:bg-secondary/20 transition-all duration-300"
              >
                {r.image && (
                  <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-muted">
                    <Image src={r.image} alt={r.title} width={r.width || 64} height={r.height || 64} className="w-full h-full object-cover" />
                  </div>
                )}
                <div>
                  <p className="text-base font-medium text-foreground font-sans">{r.title}</p>
                  <p className="text-sm text-muted-foreground font-sans">{r.subtitle} &middot; {r.type}</p>
                </div>
                <span className="ml-auto size-8 flex items-center justify-center rounded-full bg-muted text-muted-foreground flex-shrink-0">
                  {r.type === "photo" ? <ImageIcon className="size-4" weight="light" /> : <Article className="size-4" weight="light" />}
                </span>
              </Link>
            ))}
          </div>
        )}

        {isEmptyQuery && !loading && (
          <div className="text-center py-16">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
              <MagnifyingGlass className="size-6 text-muted-foreground" weight="light" />
            </div>
            <p className="text-lg text-muted-foreground font-heading mb-2">Search LUMEN</p>
            <p className="text-sm text-muted-foreground/60 font-sans">Type at least 2 characters to search photos and articles</p>
          </div>
        )}
      </div>
    </main>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <main id="main-content" className="overflow-x-hidden w-full max-w-full">
        <div className="max-w-[900px] mx-auto px-6 lg:px-16 pt-32 pb-32">
          <h1 className="font-heading text-4xl md:text-6xl tracking-tight mb-2">Search results</h1>
          <div className="text-center py-16 text-sm text-muted-foreground font-sans">Loading...</div>
        </div>
      </main>
    }>
      <SearchContent />
    </Suspense>
  );
}
