"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { MagnifyingGlass, Image, Article } from "@phosphor-icons/react";

interface SearchResult {
  type: "photo" | "journal";
  title: string;
  subtitle: string;
  href: string;
}

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const search = useCallback(async (q: string) => {
    if (q.length < 2) { setResults([]); return; }
    setLoading(true);
    try {
      const [photoRes, journalRes] = await Promise.all([
        fetch(`/api/photos?q=${encodeURIComponent(q)}`),
        fetch(`/api/journal?q=${encodeURIComponent(q)}`),
      ]);
      const photos: { id: string; title: string; artist: string }[] = await photoRes.json();
      const journals: { slug: string; title: string; author: string }[] = await journalRes.json();

      setResults([
        ...photos.map((p) => ({ type: "photo" as const, title: p.title, subtitle: p.artist, href: `/photo/${p.id}` })),
        ...journals.map((j) => ({ type: "journal" as const, title: j.title, subtitle: j.author, href: `/journal/${j.slug}` })),
      ]);
    } catch {
      // Silent fail for search
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => search(query), 200);
    return () => clearTimeout(timer);
  }, [query, search]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const focusableElements = dialog.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { onClose(); return; }
      if (e.key !== "Tab") return;
      if (e.shiftKey) {
        if (document.activeElement === firstFocusable) {
          e.preventDefault();
          lastFocusable?.focus();
        }
      } else {
        if (document.activeElement === lastFocusable) {
          e.preventDefault();
          firstFocusable?.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[20vh]" onClick={onClose}>
      <div className="fixed inset-0 bg-background/80 backdrop-blur-md" />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        className="relative w-full max-w-xl bg-card border border-border rounded-2xl shadow-[0_20px_60px_-20px_rgba(0,0,0,0.15)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-border">
          <MagnifyingGlass className="size-5 text-muted-foreground" weight="light" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search photos and articles..."
            className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground/50 text-base font-sans focus:outline-none"
          />
          <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md bg-muted text-xs text-muted-foreground font-sans border border-border">
            esc
          </kbd>
        </div>

        <div className="max-h-[400px] overflow-y-auto" role="listbox" aria-live="polite">
          {loading && (
            <div className="p-8 text-center text-sm text-muted-foreground font-sans">Searching...</div>
          )}

          {!loading && query.length > 0 && results.length === 0 && (
            <div className="p-8 text-center">
              <p className="text-sm text-muted-foreground font-sans">No results for &ldquo;{query}&rdquo;</p>
            </div>
          )}

          {!loading && results.length > 0 && (
            <>
              <div className="py-2">
                {results.map((r, i) => (
                  <button
                    key={i}
                    onClick={() => { router.push(r.href); onClose(); }}
                    className="w-full flex items-center gap-4 px-5 py-3 hover:bg-muted/50 transition-colors duration-150 text-left"
                  >
                    <span className="size-8 flex items-center justify-center rounded-lg bg-muted text-muted-foreground flex-shrink-0">
                      {r.type === "photo" ? <Image className="size-4" weight="light" alt="" /> : <Article className="size-4" weight="light" />}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-foreground font-sans">{r.title}</p>
                      <p className="text-xs text-muted-foreground font-sans">{r.subtitle} &middot; {r.type}</p>
                    </div>
                  </button>
                ))}
              </div>
              <div className="border-t border-border px-5 py-3">
                <button
                  onClick={() => { router.push(`/search?q=${encodeURIComponent(query)}`); onClose(); }}
                  className="text-xs text-gold hover:text-gold/80 font-sans transition-colors duration-200"
                >
                  View all results &rarr;
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
