"use client";

import { Share, Link as LinkIcon, Check } from "@phosphor-icons/react";
import { useState } from "react";

export function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);

  const shareText = `${title} — LUMEN`;

  function handleShare() {
    if (navigator.share) {
      navigator.share({ title: shareText, url }).catch(() => {});
    }
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  }

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={handleShare}
        aria-label="Share"
        className="size-9 flex items-center justify-center rounded-full bg-secondary text-muted-foreground hover:text-foreground hover:bg-gold-muted/30 transition-all duration-300"
      >
        <Share className="size-4" weight="light" />
      </button>
      <button
        onClick={handleCopy}
        aria-label="Copy link"
        className="size-9 flex items-center justify-center rounded-full bg-secondary text-muted-foreground hover:text-foreground hover:bg-gold-muted/30 transition-all duration-300"
      >
        {copied ? <Check className="size-4 text-gold" weight="light" /> : <LinkIcon className="size-4" weight="light" />}
      </button>
    </div>
  );
}
