import { ContactForm } from "@/components/lumen/contact-form";
import { Envelope } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — LUMEN",
  description: "Get in touch with the LUMEN collective.",
};

export default function ContactPage() {
  return (
    <main id="main-content" className="overflow-x-hidden w-full max-w-full">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-16 pt-32 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-muted/30 text-gold text-xs font-medium tracking-[0.2em] uppercase font-sans mb-6">
              Get in Touch
            </span>
            <h1 className="font-heading text-5xl md:text-7xl tracking-tight text-balance mb-6">
              Let&apos;s <span className="text-gold italic">collaborate</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-[45ch] leading-relaxed mb-10 font-sans">
              Commissions, licensing, exhibitions, or just a conversation about
              photography. We read every message.
            </p>
            <div className="flex flex-col gap-4 text-sm text-muted-foreground font-sans">
              <a href="mailto:hello@lumen.gallery" className="inline-flex items-center gap-2 hover:text-gold transition-colors duration-300">
                <Envelope className="size-4" weight="light" />
                hello@lumen.gallery
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="p-1.5 rounded-[2rem] bg-secondary/30 ring-1 ring-border">
              <div className="p-10 rounded-[calc(2rem-0.375rem)] bg-background shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
