"use client";

import { useState, useEffect } from "react";
import { Nav } from "@/components/lumen/nav";
import { Footer } from "@/components/lumen/footer";
import { CommandPalette } from "@/components/lumen/command-palette";

export function Shell({ children }: { children: React.ReactNode }) {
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
      <CommandPalette key={String(searchOpen)} open={searchOpen} onClose={() => setSearchOpen(false)} />
      <Nav onOpenSearch={() => setSearchOpen(true)} />
      {children}
      <Footer />
    </>
  );
}
