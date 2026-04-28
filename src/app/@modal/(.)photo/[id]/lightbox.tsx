"use client";

import { useEffect, useCallback, useState, useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { X, Camera, Heart, Eye, Calendar } from "@phosphor-icons/react";
import type { Photo } from "@/lib/data/types";

export function Lightbox({ photo }: { photo: Photo }) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDivElement>(null);
  const [imgLoaded, setImgLoaded] = useState(false);

  const close = useCallback(() => {
    router.back();
  }, [router]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const focusableElements = dialog.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];

    function trapFocus(e: KeyboardEvent) {
      if (e.key !== "Tab") return;
      if (e.shiftKey) {
        if (document.activeElement === firstFocusable) {
          e.preventDefault();
          lastFocusable?.focus();
        }
      } else {
        if (document.activeElement === lastFocusable) {
          e.preventDefault();
          firstFocusable?.focus();
        }
      }
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      trapFocus(e);
    };

    firstFocusable?.focus();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [close]);

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Photo lightbox"
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 backdrop-blur-2xl"
      onClick={close}
    >
      <button
        onClick={close}
        aria-label="Close lightbox"
        className="absolute top-6 right-6 size-10 flex items-center justify-center rounded-full bg-foreground/5 hover:bg-foreground/10 text-foreground transition-colors duration-300 z-10"
      >
        <X className="size-5" weight="light" />
      </button>

      <div
        className="flex flex-col lg:flex-row items-center gap-8 max-w-[90vw] max-h-[90vh] p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image with double-bezel */}
        <div className="flex-shrink-0 max-w-full lg:max-w-[65%] max-h-[80vh]">
          <div className="p-1.5 rounded-[2rem] bg-secondary/20 ring-1 ring-border/30">
            <div className="overflow-hidden rounded-[calc(2rem-0.375rem)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
              {!imgLoaded && (
                <div className="w-full aspect-[4/5] animate-shimmer rounded-[calc(2rem-0.375rem)] bg-muted/30" />
              )}
              <Image
                src={photo.srcFull}
                alt={photo.title}
                width={photo.width}
                height={photo.height}
                priority
                className={`w-full max-h-[75vh] object-contain ${imgLoaded ? "block" : "hidden"}`}
                onLoad={() => setImgLoaded(true)}
              />
            </div>
          </div>
        </div>

        {/* Sidebar metadata */}
        <div className="flex flex-col gap-6 max-w-sm text-left">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-muted/30 text-gold text-xs font-medium tracking-[0.2em] uppercase font-sans w-fit">
            {photo.category}
          </span>
          <h2 className="font-heading text-3xl md:text-4xl tracking-tight">{photo.title}</h2>
          <p className="text-lg text-muted-foreground font-sans">{photo.artist}</p>
          <p className="text-sm text-foreground/70 leading-relaxed font-sans max-w-[40ch]">{photo.description}</p>

          <div className="flex gap-4 text-sm text-muted-foreground font-sans">
            <span className="inline-flex items-center gap-1.5"><Eye className="size-4" weight="light" /> {photo.views.toLocaleString()}</span>
            <span className="inline-flex items-center gap-1.5"><Heart className="size-4" weight="light" /> {photo.likes.toLocaleString()}</span>
            <span className="inline-flex items-center gap-1.5"><Calendar className="size-4" weight="light" /> {photo.date}</span>
          </div>

          <div className="pt-4 border-t border-border">
            <p className="text-xs font-medium tracking-[0.15em] uppercase text-muted-foreground mb-3 font-sans flex items-center gap-2">
              <Camera className="size-3.5" weight="light" /> EXIF
            </p>
            <dl className="grid grid-cols-2 gap-y-2 gap-x-4">
              {Object.entries(photo.exif).map(([key, value]) => (
                <div key={key}>
                  <dt className="text-[10px] text-muted-foreground uppercase font-sans">{key}</dt>
                  <dd className="text-xs font-mono text-foreground/70">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
