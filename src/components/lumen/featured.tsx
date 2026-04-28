"use client";

import { useEffect, useRef } from "react";
import { Sparkle, Medal, Globe } from "@phosphor-icons/react";

const PHOTOGRAPHERS = [
  {
    name: "Elena Vasquez",
    location: "Patagonia, Argentina",
    specialty: "Landscape & Natural Light",
    image: "https://picsum.photos/seed/elena-portrait/400/500",
    quote:
      "I chase the moment when the mountain decides to reveal itself — that fleeting second of perfect clarity.",
  },
  {
    name: "Marcus Chen",
    location: "Reykjavik, Iceland",
    specialty: "Astrophotography",
    image: "https://picsum.photos/seed/marcus-portrait/400/500",
    quote:
      "The night sky is not dark — it is filled with light that has traveled millions of years to reach us.",
  },
  {
    name: "Priya Kapoor",
    location: "Jaipur, India",
    specialty: "Portrait & Cultural Narrative",
    image: "https://picsum.photos/seed/priya-portrait/400/500",
    quote:
      "A face carries the geography of a life lived. My work is to map that terrain with honesty.",
  },
];

const STATS = [
  { value: "2,847", label: "Published Works", icon: Sparkle },
  { value: "94", label: "Awards Received", icon: Medal },
  { value: "63", label: "Countries Reached", icon: Globe },
];

export function Featured() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll("[data-reveal]");
            items.forEach((item, i) => {
              (item as HTMLElement).style.animationDelay = `${i * 100}ms`;
              item.classList.add("animate-fade-up");
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="featured"
      className="px-6 lg:px-16 py-32 md:py-48 bg-secondary/30"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Stats row */}
        <div className="grid grid-cols-3 gap-8 md:gap-16 mb-32">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              data-reveal
              className="opacity-0 translate-y-8 blur-sm flex flex-col items-start gap-3"
              style={{ animationFillMode: "forwards" }}
            >
              <stat.icon className="size-6 text-gold" weight="light" />
              <span className="font-heading text-4xl md:text-6xl tracking-tight">
                {stat.value}
              </span>
              <span className="text-sm text-muted-foreground font-sans">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Section header — left aligned */}
        <div data-reveal className="opacity-0 translate-y-8 blur-sm mb-20" style={{ animationFillMode: "forwards" }}>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-muted/30 text-gold text-xs font-medium tracking-[0.2em] uppercase font-sans mb-6">
            Meet the Collective
          </span>
          <h2 className="font-heading text-5xl md:text-7xl tracking-tight text-balance">
            The <span className="text-gold italic">visionaries</span> behind
            the lens
          </h2>
        </div>

        {/* Photographers — 2-column zigzag layout (no generic 3-column) */}
        <div className="flex flex-col gap-24">
          {PHOTOGRAPHERS.map((photographer, i) => (
            <div
              key={photographer.name}
              data-reveal
              className={`opacity-0 translate-y-8 blur-sm grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center ${
                i % 2 === 1 ? "md:[direction:rtl]" : ""
              }`}
              style={{ animationFillMode: "forwards" }}
            >
              {/* Image — double-bezel */}
              <div
                className={`md:col-span-5 ${i % 2 === 1 ? "md:[direction:ltr]" : ""}`}
              >
                <div className="p-1.5 rounded-[2rem] bg-secondary/50 ring-1 ring-border">
                  <div className="overflow-hidden rounded-[calc(2rem-0.375rem)] aspect-[4/5] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
                    <img
                      src={photographer.image}
                      alt={photographer.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-all duration-1000 ease-[cubic-bezier(0.32,0.72,0,1)] hover:scale-105"
                    />
                  </div>
                </div>
              </div>

              {/* Text */}
              <div className={`md:col-span-7 ${i % 2 === 1 ? "md:[direction:ltr] text-right" : ""}`}>
                <p className="text-sm text-gold font-medium tracking-[0.15em] uppercase font-sans mb-3">
                  {photographer.specialty}
                </p>
                <h3 className="font-heading text-3xl md:text-5xl tracking-tight mb-4">
                  {photographer.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-6 font-sans">
                  {photographer.location}
                </p>
                <blockquote
                  className={`text-lg text-muted-foreground italic leading-relaxed max-w-[45ch] font-heading ${
                    i % 2 === 1 ? "md:ml-auto" : ""
                  }`}
                >
                  &ldquo;{photographer.quote}&rdquo;
                </blockquote>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
