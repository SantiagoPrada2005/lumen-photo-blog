"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function CookieConsent() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    return !localStorage.getItem("cookie-consent");
  });

  function acceptAll() {
    localStorage.setItem("cookie-consent", "all");
    setVisible(false);
  }

  function acceptEssential() {
    localStorage.setItem("cookie-consent", "essential");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-[500px] p-5 rounded-2xl bg-card border border-border shadow-2xl backdrop-blur-xl"
    >
      <p className="text-sm text-foreground/80 font-sans mb-4 leading-relaxed">
        This site uses cookies for analytics and essential functionality. By continuing, you agree to our{" "}
        <a href="/privacy" className="text-gold hover:underline">Privacy Policy</a>.
      </p>
      <div className="flex gap-3">
        <Button
          onClick={acceptEssential}
          className="flex-1 rounded-full bg-secondary text-foreground hover:bg-secondary/80 transition-all duration-300"
        >
          Essential Only
        </Button>
        <Button
          onClick={acceptAll}
          className="flex-1 rounded-full bg-foreground text-background hover:bg-foreground/90 transition-all duration-300"
        >
          Accept All
        </Button>
      </div>
    </div>
  );
}
