"use client";

import { useState, useEffect } from "react";
import { List, Camera, MagnifyingGlass, X } from "@phosphor-icons/react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const NAV_ITEMS = [
  { label: "Gallery", href: "/" },
  { label: "Journal", href: "/journal" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Nav({ onOpenSearch }: { onOpenSearch?: () => void }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-40 flex justify-center pt-6 px-4">
      <nav
        className={`
          flex items-center justify-between w-full max-w-2xl
          px-5 py-3 rounded-full
          backdrop-blur-2xl border
          transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]
          ${
            scrolled
              ? "bg-background/80 border-border shadow-[0_4px_24px_-8px_rgba(0,0,0,0.06)]"
              : "bg-background/50 border-transparent"
          }
        `}
      >
        <Link
          href="/"
          className="flex items-center gap-2 font-heading text-lg font-semibold tracking-tight text-foreground no-underline"
        >
          <Camera className="size-5 text-gold" weight="light" />
          LUMEN
        </Link>

        <ul className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground rounded-full transition-colors duration-300"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={onOpenSearch}
            aria-label="Search"
            className="size-8 flex items-center justify-center rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors duration-300"
          >
            <MagnifyingGlass className="size-4" weight="light" />
          </button>
          <Button
            variant="default"
            size="sm"
            className="rounded-full px-5 bg-foreground text-background hover:bg-foreground/90"
            render={<Link href="/#newsletter" />}
          >
            Subscribe
          </Button>
        </div>

        <Sheet>
          <SheetTrigger className="md:hidden rounded-full p-0 size-8 flex items-center justify-center hover:bg-muted transition-colors duration-300">
            <List className="size-5" weight="light" />
          </SheetTrigger>
          <SheetContent side="right" className="w-full max-w-sm pt-16">
            <SheetClose className="absolute top-6 right-6 size-10 flex items-center justify-center rounded-full hover:bg-muted transition-colors duration-300">
              <X className="size-5" weight="light" />
            </SheetClose>
            <nav className="flex flex-col gap-8">
              {NAV_ITEMS.map((item, i) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-3xl font-heading font-semibold tracking-tight text-foreground no-underline transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:translate-x-2"
                  style={{ transitionDelay: `${i * 50}ms` }}
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-8">
                <Link href="/#newsletter" className="inline-flex items-center justify-center rounded-full px-8 py-6 bg-foreground text-background hover:bg-foreground/90 text-sm font-medium transition-all duration-300">
                  Subscribe
                </Link>
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
