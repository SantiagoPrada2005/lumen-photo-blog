import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Licensing",
  description: "License LUMEN photographs for commercial, editorial, or personal use.",
};

export default function LicensingPage() {
  return (
    <main id="main-content" className="overflow-x-hidden w-full max-w-full">
      <article className="max-w-[720px] mx-auto px-6 lg:px-16 pt-32 pb-32">
        <h1 className="font-heading text-4xl md:text-6xl tracking-tight mb-8">Licensing</h1>
        <div className="prose prose-stone max-w-none font-sans prose-headings:font-heading prose-headings:tracking-tight prose-p:leading-relaxed prose-p:text-foreground/80">
          <p>Every image in the LUMEN collection is available for licensing. We offer flexible terms for commercial, editorial, and personal use.</p>
          <h2>Commercial License</h2>
          <p>For advertising, marketing, product packaging, and commercial websites. Pricing is based on usage, duration, and territory.</p>
          <h2>Editorial License</h2>
          <p>For magazines, newspapers, blogs, documentaries, and non-commercial publications. Requires credit: &ldquo;&copy; [Photographer] / LUMEN.&rdquo;</p>
          <h2>Fine Art Prints</h2>
          <p>Limited edition archival prints are available for most works in the collection. Each print is signed, numbered, and accompanied by a certificate of authenticity.</p>
          <h2>Request a License</h2>
          <p>Contact our licensing team at licensing@lumen.gallery with the photograph ID, intended use, duration, and territory. We respond within 48 hours.</p>
        </div>
      </article>
    </main>
  );
}
