"use client";

import { useEffect, useRef } from "react";
import { ArrowRight } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-up");
          }
        });
      },
      { threshold: 0.1 }
    );

    const children = el.querySelectorAll("[data-reveal]");
    children.forEach((child) => observer.observe(child));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100dvh] flex items-center px-6 lg:px-16 pt-32 pb-24"
    >
      {/* Background ambient glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full bg-gold-muted/20 blur-[120px] pointer-events-none"
      />

      <div className="w-full max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
        {/* Left: Editorial typography */}
        <div className="lg:col-span-7 flex flex-col gap-10">
          <div
            data-reveal
            className="opacity-0 translate-y-8 blur-sm"
            style={{ animationDelay: "0ms", animationFillMode: "forwards" }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-muted/30 text-gold text-xs font-medium tracking-[0.2em] uppercase font-sans">
              Curated Fine Art Photography
            </span>
          </div>

          <h1
            data-reveal
            className="opacity-0 translate-y-8 blur-sm font-heading text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[1.05] tracking-tight text-balance"
            style={{ animationDelay: "100ms", animationFillMode: "forwards" }}
          >
            Where light
            <br />
            <span className="text-gold">becomes</span>
            <br />
            legacy
          </h1>

          <p
            data-reveal
            className="opacity-0 translate-y-8 blur-sm text-lg text-muted-foreground max-w-[55ch] leading-relaxed font-sans"
            style={{ animationDelay: "200ms", animationFillMode: "forwards" }}
          >
            An extraordinary collective of the world&apos;s most visionary
            photographers. Each frame a story, each shadow a secret, each light
            a revelation.
          </p>

          <div
            data-reveal
            className="opacity-0 translate-y-8 blur-sm flex flex-wrap gap-4"
            style={{ animationDelay: "300ms", animationFillMode: "forwards" }}
          >
            <Button
              render={<a href="#gallery" />}
              className="rounded-full px-8 py-6 text-base bg-foreground text-background hover:bg-foreground/90 group transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98]"
            >
              Explore the Gallery
              <span className="ml-2 inline-flex items-center justify-center w-7 h-7 rounded-full bg-background/10 group-hover:translate-x-1 group-hover:-translate-y-[1px] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]">
                <ArrowRight className="size-3.5" weight="light" />
              </span>
            </Button>

            <Button
              variant="outline"
              className="rounded-full px-8 py-6 text-base border-border hover:bg-secondary/50 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
              render={<a href="#featured" />}
            >
              Meet the Artists
            </Button>
          </div>
        </div>

        {/* Right: Featured image with double-bezel */}
        <div
          data-reveal
          className="lg:col-span-5 opacity-0 translate-y-8 blur-sm"
          style={{ animationDelay: "400ms", animationFillMode: "forwards" }}
        >
          <div className="relative p-2 rounded-[2.5rem] bg-secondary/50 ring-1 ring-border">
            <div className="relative overflow-hidden rounded-[calc(2.5rem-0.5rem)] aspect-[3/4] shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)]">
              <img
                src="https://picsum.photos/seed/lumen-hero-mountain/800/1067"
                alt="Mountain landscape in golden light"
                className="w-full h-full object-cover transition-all duration-1000 ease-[cubic-bezier(0.32,0.72,0,1)] hover:scale-105"
                loading="eager"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"
              />
            </div>
          </div>

          {/* Caption */}
          <p className="mt-4 ml-4 text-sm text-muted-foreground font-sans">
            <span className="font-medium text-foreground">Alpine Silence</span>{" "}
            &mdash; Elena Vasquez, 2025
          </p>
        </div>
      </div>
    </section>
  );
}
