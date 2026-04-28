import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms and conditions for using LUMEN.",
};

export default function TermsPage() {
  return (
    <main id="main-content" className="overflow-x-hidden w-full max-w-full">
      <article className="max-w-[720px] mx-auto px-6 lg:px-16 pt-32 pb-32">
        <h1 className="font-heading text-4xl md:text-6xl tracking-tight mb-8">Terms of Service</h1>
        <div className="prose prose-stone max-w-none font-sans prose-headings:font-heading prose-headings:tracking-tight prose-p:leading-relaxed prose-p:text-foreground/80">
          <p>Last updated: April 2026</p>
          <h2>Acceptance of Terms</h2>
          <p>By accessing LUMEN, you agree to these terms. If you do not agree, please do not use the site.</p>
          <h2>Intellectual Property</h2>
          <p>All photographs, essays, and editorial content on this site are the intellectual property of their respective creators and LUMEN. Reproduction without permission is prohibited.</p>
          <h2>Image Licensing</h2>
          <p>For licensing inquiries regarding any photograph displayed on LUMEN, please contact licensing@lumen.gallery or visit our Licensing page.</p>
          <h2>User Conduct</h2>
          <p>When using our contact forms or newsletter, you agree to provide accurate information. We reserve the right to block submissions that appear to be spam or abuse.</p>
          <h2>Disclaimer</h2>
          <p>This site is provided &quot;as is.&quot; LUMEN makes no warranties regarding the accuracy or availability of content. Images used are for demonstration purposes via picsum.photos.</p>
          <h2>Changes to Terms</h2>
          <p>We may update these terms. Continued use after changes constitutes acceptance.</p>
          <h2>Contact</h2>
          <p>Legal inquiries: legal@lumen.gallery</p>
        </div>
      </article>
    </main>
  );
}
