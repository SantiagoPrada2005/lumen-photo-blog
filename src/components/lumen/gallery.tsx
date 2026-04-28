"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, Eye } from "@phosphor-icons/react";
import { ScrollReveal } from "@/components/lumen/scroll-reveal";
import { GallerySkeleton } from "@/components/lumen/skeleton";
import type { Photo } from "@/lib/data/types";

const GALLERY_PHOTOS: (Photo & { span: string })[] = [
  { id: "celestial-drift", span: "md:col-span-4 md:row-span-2", title: "Celestial Drift", artist: "Marcus Chen", artistSlug: "marcus-chen", category: "astrophotography", src: "https://picsum.photos/seed/lumen-galaxy-night/800/1000", srcFull: "https://picsum.photos/seed/lumen-galaxy-night/1600/2000", width: 800, height: 1000, exif: { camera: "", lens: "", aperture: "", shutter: "", iso: "", focal: "" }, date: "2025-11-14", description: "", related: [], views: 2847, likes: 413 },
  { id: "tidal-memory", span: "md:col-span-3 md:row-span-1", title: "Tidal Memory", artist: "Sophia Laurent", artistSlug: "sophia-laurent", category: "landscape", src: "https://picsum.photos/seed/lumen-ocean-wave/800/600", srcFull: "https://picsum.photos/seed/lumen-ocean-wave/1600/1200", width: 800, height: 600, exif: { camera: "", lens: "", aperture: "", shutter: "", iso: "", focal: "" }, date: "2025-10-02", description: "", related: [], views: 1932, likes: 298 },
  { id: "ethereal-veil", span: "md:col-span-5 md:row-span-1", title: "Ethereal Veil", artist: "Yuki Tanaka", artistSlug: "yuki-tanaka", category: "landscape", src: "https://picsum.photos/seed/lumen-forest-mist/800/600", srcFull: "https://picsum.photos/seed/lumen-forest-mist/1600/1200", width: 800, height: 600, exif: { camera: "", lens: "", aperture: "", shutter: "", iso: "", focal: "" }, date: "2025-09-18", description: "", related: [], views: 3215, likes: 567 },
  { id: "golden-expanse", span: "md:col-span-5 md:row-span-1", title: "Golden Expanse", artist: "Amara Osei", artistSlug: "amara-osei", category: "landscape", src: "https://picsum.photos/seed/lumen-desert-dune/800/500", srcFull: "https://picsum.photos/seed/lumen-desert-dune/1600/1000", width: 800, height: 500, exif: { camera: "", lens: "", aperture: "", shutter: "", iso: "", focal: "" }, date: "2025-08-22", description: "", related: [], views: 1890, likes: 341 },
  { id: "concrete-rain", span: "md:col-span-3 md:row-span-1", title: "Concrete Rain", artist: "Theo Richter", artistSlug: "theo-richter", category: "urban", src: "https://picsum.photos/seed/lumen-urban-rain/800/600", srcFull: "https://picsum.photos/seed/lumen-urban-rain/1600/1200", width: 800, height: 600, exif: { camera: "", lens: "", aperture: "", shutter: "", iso: "", focal: "" }, date: "2025-07-11", description: "", related: [], views: 2456, likes: 432 },
  { id: "luminous-solitude", span: "md:col-span-3 md:row-span-2", title: "Luminous Solitude", artist: "Priya Kapoor", artistSlug: "priya-kapoor", category: "portrait", src: "https://picsum.photos/seed/lumen-portrait-light/800/1000", srcFull: "https://picsum.photos/seed/lumen-portrait-light/1600/2000", width: 800, height: 1000, exif: { camera: "", lens: "", aperture: "", shutter: "", iso: "", focal: "" }, date: "2025-06-04", description: "", related: [], views: 4102, likes: 723 },
  { id: "summit-reverie", span: "md:col-span-5 md:row-span-1", title: "Summit Reverie", artist: "Elena Vasquez", artistSlug: "elena-vasquez", category: "landscape", src: "https://picsum.photos/seed/lumen-mountain-peak/800/600", srcFull: "https://picsum.photos/seed/lumen-mountain-peak/1600/1200", width: 800, height: 600, exif: { camera: "", lens: "", aperture: "", shutter: "", iso: "", focal: "" }, date: "2025-05-17", description: "", related: [], views: 3671, likes: 598 },
];

export function Gallery() {
  const [photos, setPhotos] = useState<typeof GALLERY_PHOTOS>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        await new Promise((r) => setTimeout(r, 800));
        setPhotos(GALLERY_PHOTOS);
      } catch {
        setError("Failed to load gallery");
      } finally {
        setLoading(false);
      }
    };
    load();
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

        {loading && <GallerySkeleton />}

        {error && (
          <div className="text-center py-20">
            <p className="text-muted-foreground mb-4">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="text-sm text-gold hover:underline font-sans"
            >
              Try again
            </button>
          </div>
        )}

        {!loading && !error && photos.length === 0 && (
          <div className="text-center py-32">
            <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-gold-muted/20 flex items-center justify-center">
              <span className="font-heading text-4xl text-gold/40">&mdash;</span>
            </div>
            <p className="text-xl text-muted-foreground font-heading mb-2">No photographs yet</p>
            <p className="text-sm text-muted-foreground/60 font-sans">New works are being curated. Subscribe for updates.</p>
          </div>
        )}

        {!loading && !error && photos.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-12 auto-rows-[minmax(240px,auto)] gap-4 md:gap-6 grid-flow-dense">
            {photos.map((photo) => (
              <ScrollReveal key={photo.id} className={photo.span} delay={0}>
                <Link href={`/photo/${photo.id}`} className="block group">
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

        {!loading && !error && photos.length > 0 && (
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
