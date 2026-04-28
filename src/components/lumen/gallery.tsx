"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, Eye } from "@phosphor-icons/react";
import { ScrollReveal } from "@/components/lumen/scroll-reveal";
import { GallerySkeleton } from "@/components/lumen/skeleton";
import { getAllPhotos } from "@/lib/data/photos";
import type { Photo } from "@/lib/data/types";

const BENTO_SPANS = [
  "md:col-span-4 md:row-span-2",
  "md:col-span-3 md:row-span-1",
  "md:col-span-5 md:row-span-1",
  "md:col-span-5 md:row-span-1",
  "md:col-span-3 md:row-span-1",
  "md:col-span-3 md:row-span-2",
  "md:col-span-5 md:row-span-1",
];

type GalleryPhoto = Photo & { span: string };

export function Gallery() {
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [status, setStatus] = useState<"loading" | "empty" | "error" | "success">("loading");
  const gridRef = useRef<HTMLDivElement>(null);

  const handleGridKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(e.key)) return;
    const grid = gridRef.current;
    if (!grid) return;
    const cards = grid.querySelectorAll<HTMLElement>("a[href^='/photo/']");
    if (cards.length === 0) return;
    const current = document.activeElement;
    const currentIdx = Array.from(cards).indexOf(current as HTMLElement);

    let nextIdx = currentIdx;
    if (currentIdx === -1) nextIdx = 0;
    else if (e.key === "ArrowRight" || e.key === "ArrowDown") nextIdx = Math.min(currentIdx + 1, cards.length - 1);
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") nextIdx = Math.max(currentIdx - 1, 0);

    if (nextIdx !== currentIdx) {
      e.preventDefault();
      cards[nextIdx].focus();
    }
  }, []);

  useEffect(() => {
    getAllPhotos()
      .then((data) => {
        const withSpans = data.slice(0, BENTO_SPANS.length).map((p, i) => ({
          ...p,
          span: BENTO_SPANS[i],
        }));
        setPhotos(withSpans);
        setStatus(data.length === 0 ? "empty" : "success");
      })
      .catch(() => setStatus("error"));
  }, []);

  return (
    <section id="gallery" className="px-6 lg:px-16 py-32 md:py-48">
      <div className="max-w-[1400px] mx-auto">
        <ScrollReveal>
          <div className="mb-20">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-muted/30 text-gold text-xs font-medium tracking-[0.2em] uppercase font-sans mb-6">
              Curated Collection
            </span>
            <h2 className="font-heading text-5xl md:text-7xl tracking-tight text-balance">
              The <span className="text-gold italic">Gallery</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-[50ch] leading-relaxed">
              A meticulously curated selection from our archives.
            </p>
          </div>
        </ScrollReveal>

        {status === "loading" && <GallerySkeleton />}

        {status === "error" && (
          <div className="text-center py-20">
            <p className="text-muted-foreground mb-4">Failed to load gallery</p>
            <button
              onClick={() => window.location.reload()}
              className="text-sm text-gold hover:underline font-sans"
            >
              Try again
            </button>
          </div>
        )}

        {status === "empty" && (
          <div className="text-center py-32">
            <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-gold-muted/20 flex items-center justify-center">
              <span className="font-heading text-4xl text-gold/40">&mdash;</span>
            </div>
            <p className="text-xl text-muted-foreground font-heading mb-2">No photographs yet</p>
            <p className="text-sm text-muted-foreground/60 font-sans">New works are being curated. Subscribe for updates.</p>
          </div>
        )}

        {status === "success" && photos.length > 0 && (
          <div ref={gridRef} onKeyDown={handleGridKeyDown} className="grid grid-cols-1 md:grid-cols-12 auto-rows-[minmax(240px,auto)] gap-4 md:gap-6 grid-flow-dense">
            {photos.map((photo) => (
              <ScrollReveal key={photo.id} className={photo.span} delay={0}>
                <Link href={`/photo/${photo.id}`} className="block group focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 rounded-[1.5rem]" tabIndex={0}>
                  <div className="h-full p-1.5 rounded-[1.5rem] bg-secondary/30 ring-1 ring-border/50 group-hover:ring-gold-muted/50 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]">
                    <div className="relative overflow-hidden rounded-[calc(1.5rem-0.375rem)] h-full shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
                      <Image
                        src={photo.src}
                        alt={photo.title}
                        width={photo.width}
                        height={photo.height}
                        className="w-full h-full object-cover transition-all duration-1000 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]">
                        <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between">
                          <div>
                            <p className="text-white font-heading text-lg font-semibold">{photo.title}</p>
                            <p className="text-white/70 text-sm font-sans">{photo.artist}</p>
                          </div>
                          <div className="flex gap-2">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-white text-xs">
                              <Eye className="size-3.5" weight="light" /> {photo.views >= 1000 ? `${(photo.views / 1000).toFixed(1)}k` : photo.views}
                            </span>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-white text-xs">
                              <Heart className="size-3.5" weight="light" /> {photo.likes}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        )}

        {status === "success" && photos.length > 0 && (
          <div className="mt-16 flex justify-start">
            <Link
              href="/categories/all"
              className="group inline-flex items-center gap-3 font-sans text-base font-medium text-foreground hover:text-gold transition-colors duration-500"
            >
              View the complete archive
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-foreground/5 group-hover:bg-gold/10 group-hover:translate-x-1 group-hover:-translate-y-[1px] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]">
                <ArrowRight className="size-4" weight="light" />
              </span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
