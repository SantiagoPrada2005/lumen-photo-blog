"use client";

import { useState } from "react";
import { Camera, InstagramLogo, Envelope, ArrowUp } from "@phosphor-icons/react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/lumen/scroll-reveal";

export function Footer() {
  const [email, setEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleNewsletterSubmit(e: React.FormEvent) {
    e.preventDefault();
    setNewsletterStatus("submitting");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error("Failed");
      setNewsletterStatus("success");
      setEmail("");
    } catch {
      setNewsletterStatus("error");
    }
  }
  return (
    <footer className="relative px-6 lg:px-16 pt-48 pb-16">
      <div aria-hidden="true" className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-gold-muted/10 blur-[150px] pointer-events-none" />
      <div className="max-w-[1400px] mx-auto">
        <div id="newsletter" className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 mb-32">
          <ScrollReveal className="lg:col-span-7">
            <h2 className="font-heading text-5xl md:text-7xl tracking-tight text-balance mb-6">
              Receive the <span className="text-gold italic">extraordinary</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-[50ch] leading-relaxed">
              A weekly dispatch from the frontiers of fine art photography.
            </p>
          </ScrollReveal>
          <ScrollReveal className="lg:col-span-5 flex flex-col gap-4">
            <form className="flex flex-col sm:flex-row gap-3" onSubmit={handleNewsletterSubmit}>
              <input
                type="email"
                placeholder="Your email address"
                aria-label="Email address for newsletter"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 px-5 py-3.5 rounded-full bg-background border border-border text-foreground placeholder:text-muted-foreground/50 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-gold/30 transition-all duration-300"
              />
              <Button type="submit" disabled={newsletterStatus === "submitting"} className="rounded-full px-8 py-6 bg-foreground text-background hover:bg-foreground/90 group active:scale-[0.98] transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] disabled:opacity-50">
                {newsletterStatus === "submitting" ? "Sending..." : "Subscribe"}
                <span className="ml-2 inline-flex items-center justify-center w-7 h-7 rounded-full bg-background/10 group-hover:translate-x-1 group-hover:-translate-y-[1px] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]">
                  <Envelope className="size-3.5" weight="light" />
                </span>
              </Button>
            </form>
            {newsletterStatus === "success" && <p className="text-xs text-gold font-sans">Subscribed! Welcome to LUMEN.</p>}
            {newsletterStatus === "error" && <p className="text-xs text-destructive font-sans">Something went wrong. Please try again.</p>}
            {newsletterStatus !== "success" && <p className="text-xs text-muted-foreground font-sans">No spam, ever. Unsubscribe anytime.</p>}
          </ScrollReveal>
        </div>

        <hr className="border-border mb-16" />

        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-16">
          <div className="col-span-2">
            <Link href="/" className="inline-flex items-center gap-2 font-heading text-xl font-semibold tracking-tight text-foreground no-underline mb-4">
              <Camera className="size-5 text-gold" weight="light" /> LUMEN
            </Link>
            <p className="text-sm text-muted-foreground max-w-[30ch] leading-relaxed font-sans">A sanctuary for extraordinary photography. Since 2018.</p>
            <div className="flex gap-3 mt-6">
              <a href="#" className="size-9 flex items-center justify-center rounded-full bg-secondary text-muted-foreground hover:text-foreground hover:bg-gold-muted/30 transition-all duration-300" aria-label="Instagram"><InstagramLogo className="size-4" weight="light" /></a>
              <a href="mailto:hello@lumen.gallery" className="size-9 flex items-center justify-center rounded-full bg-secondary text-muted-foreground hover:text-foreground hover:bg-gold-muted/30 transition-all duration-300" aria-label="Email"><Envelope className="size-4" weight="light" /></a>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium tracking-[0.15em] uppercase text-muted-foreground mb-4 font-sans">Explore</p>
            <ul className="flex flex-col gap-3">
              {[
                { label: "Gallery", href: "/" },
                { label: "Categories", href: "/categories/all" },
                { label: "Journal", href: "/journal" },
                { label: "About", href: "/about" },
              ].map((item) => (
                <li key={item.label}><a href={item.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 font-sans">{item.label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium tracking-[0.15em] uppercase text-muted-foreground mb-4 font-sans">Company</p>
            <ul className="flex flex-col gap-3">
              {[
                { label: "Our Story", href: "/about" },
                { label: "The Collective", href: "/about" },
                { label: "Contact", href: "/contact" },
                { label: "Journal", href: "/journal" },
              ].map((item) => (
                <li key={item.label}><a href={item.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 font-sans">{item.label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium tracking-[0.15em] uppercase text-muted-foreground mb-4 font-sans">Legal</p>
            <ul className="flex flex-col gap-3">
              {[
                { label: "Privacy", href: "/privacy" },
                { label: "Terms", href: "/terms" },
                { label: "Licensing", href: "/licensing" },
                { label: "Accessibility", href: "#" },
              ].map((item) => (
                <li key={item.label}><Link href={item.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 font-sans">{item.label}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-8 border-t border-border">
          <p className="text-xs text-muted-foreground font-sans">&copy; {new Date().getFullYear()} LUMEN Fine Art Photography. All rights reserved.</p>
          <a href="#" className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors duration-300 font-sans">
            Back to top <ArrowUp className="size-3" weight="light" />
          </a>
        </div>
      </div>
    </footer>
  );
}
