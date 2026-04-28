"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, Heart, Eye } from "@phosphor-icons/react";

const PHOTOS = [
  {
    id: 1,
    src: "https://picsum.photos/seed/lumen-galaxy-night/800/1000",
    title: "Celestial Drift",
    artist: "Marcus Chen",
    span: "md:col-span-4 md:row-span-2",
    aspect: "aspect-[4/5]",
  },
  {
    id: 2,
    src: "https://picsum.photos/seed/lumen-ocean-wave/800/600",
    title: "Tidal Memory",
    artist: "Sophia Laurent",
    span: "md:col-span-3 md:row-span-1",
    aspect: "aspect-[4/3]",
  },
  {
    id: 3,
    src: "https://picsum.photos/seed/lumen-forest-mist/800/600",
    title: "Ethereal Veil",
    artist: "Yuki Tanaka",
    span: "md:col-span-5 md:row-span-1",
    aspect: "aspect-[4/3]",
  },
  {
    id: 4,
    src: "https://picsum.photos/seed/lumen-desert-dune/800/500",
    title: "Golden Expanse",
    artist: "Amara Osei",
    span: "md:col-span-5 md:row-span-1",
    aspect: "aspect-[16/9]",
  },
  {
    id: 5,
    src: "https://picsum.photos/seed/lumen-urban-rain/800/600",
    title: "Concrete Rain",
    artist: "Theo Richter",
    span: "md:col-span-3 md:row-span-1",
    aspect: "aspect-[4/3]",
  },
  {
    id: 6,
    src: "https://picsum.photos/seed/lumen-portrait-light/800/1000",
    title: "Luminous Solitude",
    artist: "Priya Kapoor",
    span: "md:col-span-3 md:row-span-2",
    aspect: "aspect-[4/5]",
  },
  {
    id: 7,
    src: "https://picsum.photos/seed/lumen-mountain-peak/800/600",
    title: "Summit Reverie",
    artist: "Elena Vasquez",
    span: "md:col-span-5 md:row-span-1",
    aspect: "aspect-[4/3]",
  },
];

export function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll("[data-gallery-item]");
            items.forEach((item, i) => {
              (item as HTMLElement).style.animationDelay = `${i * 80}ms`;
              item.classList.add("animate-fade-up");
            });
          }
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="px-6 lg:px-16 py-32 md:py-48"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Section header — left aligned, anti-center bias */}
        <div className="mb-20">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-muted/30 text-gold text-xs font-medium tracking-[0.2em] uppercase font-sans mb-6">
            Curated Collection
          </span>
          <h2 className="font-heading text-5xl md:text-7xl tracking-tight text-balance">
            The{" "}
            <span className="text-gold italic">Gallery</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-[50ch] leading-relaxed">
            A meticulously curated selection from our archives. Each photograph
            chosen for its ability to suspend time and evoke the ineffable.
          </p>
        </div>

        {/* Gapless Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 auto-rows-[minmax(240px,auto)] gap-4 md:gap-6 grid-flow-dense">
          {PHOTOS.map((photo) => (
            <div
              key={photo.id}
              data-gallery-item
              className={`${photo.span} opacity-0 translate-y-8 blur-sm`}
              style={{ animationFillMode: "forwards" }}
            >
              {/* Double-bezel card */}
              <div className="group relative h-full p-1.5 rounded-[1.5rem] bg-secondary/30 ring-1 ring-border/50 hover:ring-gold-muted/50 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]">
                <div className="relative overflow-hidden rounded-[calc(1.5rem-0.375rem)] h-full shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-all duration-1000 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                  />

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]">
                    <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between">
                      <div>
                        <p className="text-white font-heading text-lg font-semibold">
                          {photo.title}
                        </p>
                        <p className="text-white/70 text-sm font-sans">
                          {photo.artist}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-white text-xs">
                          <Eye className="size-3.5" weight="light" /> 2.{photo.id}k
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-white text-xs">
                          <Heart className="size-3.5" weight="light" /> {photo.id * 147}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View all CTA */}
        <div className="mt-16 flex justify-start">
          <a
            href="#"
            className="group inline-flex items-center gap-3 font-sans text-base font-medium text-foreground hover:text-gold transition-colors duration-500"
          >
            View the complete archive
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-foreground/5 group-hover:bg-gold/10 group-hover:translate-x-1 group-hover:-translate-y-[1px] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]">
              <ArrowRight className="size-4" weight="light" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
