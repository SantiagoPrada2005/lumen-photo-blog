"use client";

import { useState, useEffect } from "react";
import { Nav } from "@/components/lumen/nav";
import { Hero } from "@/components/lumen/hero";
import { Gallery } from "@/components/lumen/gallery";
import { Featured } from "@/components/lumen/featured";
import { Footer } from "@/components/lumen/footer";
import { CommandPalette } from "@/components/lumen/command-palette";

export default function Home() {
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <div aria-hidden="true" className="noise-overlay" />
      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
      <Nav onOpenSearch={() => setSearchOpen(true)} />
      <main className="overflow-x-hidden w-full max-w-full">
        <Hero />
        <Gallery />
        <Featured />
      </main>
      <Footer />
    </>
  );
}
