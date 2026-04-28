"use client";

import { WarningCircle } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";

export function ErrorFallback({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <main className="min-h-[100dvh] flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 mx-auto mb-8 rounded-full bg-destructive/10 flex items-center justify-center">
          <WarningCircle className="size-10 text-destructive" weight="light" />
        </div>
        <h1 className="font-heading text-3xl md:text-4xl tracking-tight mb-4">Something went wrong</h1>
        <p className="text-muted-foreground text-sm font-sans mb-8 leading-relaxed">
          {error.message || "An unexpected error occurred. Our team has been notified."}
        </p>
        <Button onClick={reset} className="rounded-full px-8">
          Try again
        </Button>
      </div>
    </main>
  );
}
