"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ScrollReveal } from "@/components/lumen/scroll-reveal";
import type { Photographer } from "@/lib/data/types";

export default function AboutPage() {
  const [photographers, setPhotographers] = useState<Photographer[]>([]);

  useEffect(() => {
    import("@/lib/data/photographers").then((m) =>
      m.getAllPhotographers().then(setPhotographers)
    );
  }, []);

  return (
    <main id="main-content" className="overflow-x-hidden w-full max-w-full">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-16 pt-32 pb-32">
        <ScrollReveal>
          <div className="mb-32">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-muted/30 text-gold text-xs font-medium tracking-[0.2em] uppercase font-sans mb-6">
              Our Story
            </span>
            <h1 className="font-heading text-5xl md:text-7xl tracking-tight text-balance max-w-[20ch]">
              A sanctuary for the art of <span className="text-gold italic">seeing</span>
            </h1>
            <div className="mt-10 max-w-[65ch] text-lg text-foreground/80 leading-relaxed font-sans flex flex-col gap-4">
              <p>
                LUMEN was founded in 2018 with a singular conviction: that
                photography, at its highest level, is not documentation but
                revelation. We represent a collective of artists who approach
                the medium with the same rigor, intentionality, and depth that
                defines great painting or literature.
              </p>
              <p>
                Our photographers have exhibited at the Venice Biennale, the
                V&amp;A, and MoMA. Their work appears in National Geographic,
                The New York Times, and permanent collections worldwide. But
                what unites them is not prestige — it is a shared commitment to
                the image as a form of thinking.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <div className="flex flex-col gap-32">
          {photographers.map((p, i) => (
            <ScrollReveal key={p.slug} delay={0}>
              <div
                id={p.slug}
                className={`grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center ${
                  i % 2 === 1 ? "md:[direction:rtl]" : ""
                }`}
              >
                <div className={`md:col-span-5 ${i % 2 === 1 ? "md:[direction:ltr]" : ""}`}>
                  <div className="p-1.5 rounded-[2rem] bg-secondary/50 ring-1 ring-border">
                    <div className="overflow-hidden rounded-[calc(2rem-0.375rem)] aspect-[4/5] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
                      <Image
                        src={p.image}
                        alt={p.name}
                        width={400}
                        height={500}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
                <div className={`md:col-span-7 ${i % 2 === 1 ? "md:[direction:ltr] text-right" : ""}`}>
                  <p className="text-sm text-gold font-medium tracking-[0.15em] uppercase font-sans mb-3">
                    {p.specialty}
                  </p>
                  <h2 className="font-heading text-3xl md:text-5xl tracking-tight mb-4">
                    {p.name}
                  </h2>
                  <p className="text-sm text-muted-foreground mb-6 font-sans">{p.location}</p>
                  <p className={`text-base text-foreground/80 leading-relaxed max-w-[55ch] font-sans ${i % 2 === 1 ? "md:ml-auto" : ""}`}>
                    {p.bio}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </main>
  );
}
