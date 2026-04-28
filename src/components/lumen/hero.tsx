"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/lumen/scroll-reveal";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const imageRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!imageRef.current) return;
    const reducedMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageRef.current,
        { y: 0 },
        {
          y: 80,
          ease: "none",
          scrollTrigger: {
            trigger: imageRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );
    }, imageRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="relative min-h-[100dvh] flex items-center px-6 lg:px-16 pt-32 pb-24">
      <div aria-hidden="true" className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full bg-gold-muted/20 blur-[120px] pointer-events-none" />

      <div className="w-full max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
        <div className="lg:col-span-7 flex flex-col gap-10">
          <ScrollReveal delay={0}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-muted/30 text-gold text-xs font-medium tracking-[0.2em] uppercase font-sans">
              Curated Fine Art Photography
            </span>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[1.05] tracking-tight text-balance">
              Where light<br /><span className="text-gold">becomes</span><br />legacy
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <p className="text-lg text-muted-foreground max-w-[55ch] leading-relaxed font-sans">
              An extraordinary collective of the world&apos;s most visionary photographers. Each frame a story, each shadow a secret, each light a revelation.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <div className="flex flex-wrap gap-4">
              <Button render={<a href="#gallery" />} className="rounded-full px-8 py-6 text-base bg-foreground text-background hover:bg-foreground/90 group transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98]">
                Explore the Gallery
                <span className="ml-2 inline-flex items-center justify-center w-7 h-7 rounded-full bg-background/10 group-hover:translate-x-1 group-hover:-translate-y-[1px] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]">
                  <ArrowRight className="size-3.5" weight="light" />
                </span>
              </Button>
              <Button variant="outline" className="rounded-full px-8 py-6 text-base border-border hover:bg-secondary/50 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]" render={<a href="/about" />}>
                Meet the Artists
              </Button>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal className="lg:col-span-5" delay={400}>
          <div ref={imageRef} className="relative p-2 rounded-[2.5rem] bg-secondary/50 ring-1 ring-border">
            <div className="relative overflow-hidden rounded-[calc(2.5rem-0.5rem)] aspect-[3/4] shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)]">
              <Image src="https://picsum.photos/seed/lumen-hero-main/1200/800" alt="Featured editorial photograph" width={1200} height={800} priority className="w-full h-full object-cover transition-all duration-1000 ease-[cubic-bezier(0.32,0.72,0,1)] md:group-hover:scale-105" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
          </div>
          <p className="mt-4 ml-4 text-sm text-muted-foreground font-sans"><span className="font-medium text-foreground">Alpine Silence</span> &mdash; Elena Vasquez, 2025</p>
        </ScrollReveal>
      </div>
    </section>
  );
}
