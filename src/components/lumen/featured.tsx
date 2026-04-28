"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ScrollReveal } from "@/components/lumen/scroll-reveal";
import { Sparkle, Medal, Globe } from "@phosphor-icons/react";
import type { Photographer } from "@/lib/data/types";

const STATS = [
  { value: "2,847", label: "Published Works", icon: Sparkle },
  { value: "94", label: "Awards Received", icon: Medal },
  { value: "63", label: "Countries Reached", icon: Globe },
];

export function Featured() {
  const [photographers, setPhotographers] = useState<Photographer[]>([]);

  useEffect(() => {
    import("@/lib/data/photographers").then((m) =>
      m.getAllPhotographers().then(setPhotographers)
    );
  }, []);

  return (
    <section id="featured" className="px-6 lg:px-16 py-32 md:py-48 bg-secondary/30">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-3 gap-8 md:gap-16 mb-32">
          {STATS.map((stat) => (
            <ScrollReveal key={stat.label} className="flex flex-col items-start gap-3">
              <stat.icon className="size-6 text-gold" weight="light" />
              <span className="font-heading text-4xl md:text-6xl tracking-tight">{stat.value}</span>
              <span className="text-sm text-muted-foreground font-sans">{stat.label}</span>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="mb-20">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-muted/30 text-gold text-xs font-medium tracking-[0.2em] uppercase font-sans mb-6">
              Meet the Collective
            </span>
            <h2 className="font-heading text-5xl md:text-7xl tracking-tight text-balance">
              The <span className="text-gold italic">visionaries</span> behind the lens
            </h2>
          </div>
        </ScrollReveal>

        <div className="flex flex-col gap-24">
          {photographers.map((p, i) => (
            <ScrollReveal key={p.slug} delay={0}>
              <div className={`grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center ${i % 2 === 1 ? "md:[direction:rtl]" : ""}`}>
                <div className={`md:col-span-5 ${i % 2 === 1 ? "md:[direction:ltr]" : ""}`}>
                  <div className="p-1.5 rounded-[2rem] bg-secondary/50 ring-1 ring-border">
                    <div className="overflow-hidden rounded-[calc(2rem-0.375rem)] aspect-[4/5] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
                      <Image src={p.image} alt={p.name} width={400} height={500} className="w-full h-full object-cover transition-all duration-1000 ease-[cubic-bezier(0.32,0.72,0,1)] hover:scale-105" />
                    </div>
                  </div>
                </div>
                <div className={`md:col-span-7 ${i % 2 === 1 ? "md:[direction:ltr] text-right" : ""}`}>
                  <p className="text-sm text-gold font-medium tracking-[0.15em] uppercase font-sans mb-3">{p.specialty}</p>
                  <h3 className="font-heading text-3xl md:text-5xl tracking-tight mb-4">{p.name}</h3>
                  <p className="text-sm text-muted-foreground mb-6 font-sans">{p.location}</p>
                  <blockquote className={`text-lg text-muted-foreground italic leading-relaxed max-w-[45ch] font-heading ${i % 2 === 1 ? "md:ml-auto" : ""}`}>
                    &ldquo;{p.quote}&rdquo;
                  </blockquote>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
