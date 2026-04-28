"use client";

import { useState, useEffect } from "react";
import { ArrowUp } from "@phosphor-icons/react";

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
      className="fixed bottom-6 right-6 z-40 size-10 flex items-center justify-center rounded-full bg-foreground/10 backdrop-blur-md border border-border text-foreground hover:bg-foreground hover:text-background transition-all duration-300 shadow-lg"
    >
      <ArrowUp className="size-4" weight="light" />
    </button>
  );
}
