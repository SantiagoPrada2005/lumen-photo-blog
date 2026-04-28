import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How LUMEN collects, uses, and protects your information.",
};

export default function PrivacyPage() {
  return (
    <main id="main-content" className="overflow-x-hidden w-full max-w-full">
      <article className="max-w-[720px] mx-auto px-6 lg:px-16 pt-32 pb-32">
        <h1 className="font-heading text-4xl md:text-6xl tracking-tight mb-8">Privacy Policy</h1>
        <div className="prose prose-stone max-w-none font-sans prose-headings:font-heading prose-headings:tracking-tight prose-p:leading-relaxed prose-p:text-foreground/80">
          <p>Last updated: April 2026</p>
          <h2>Information We Collect</h2>
          <p>When you subscribe to our newsletter or contact us through our form, we collect the email address and name you provide. We also collect anonymized usage data through standard server logs.</p>
          <h2>How We Use Your Information</h2>
          <p>We use your email address solely to send the newsletter you subscribed to. We do not sell, rent, or share your personal information with third parties.</p>
          <h2>Cookies</h2>
          <p>This site uses minimal cookies for essential functionality (theme preference, cookie consent). No tracking or advertising cookies are used.</p>
          <h2>Third-Party Services</h2>
          <p>We use Vercel for hosting. Vercel may collect standard server logs including IP addresses. Images are served from picsum.photos for demonstration purposes.</p>
          <h2>Your Rights</h2>
          <p>You may request deletion of your personal data at any time by contacting hello@lumen.gallery. You can unsubscribe from the newsletter via the link in any email.</p>
          <h2>Contact</h2>
          <p>For questions about this policy: hello@lumen.gallery</p>
        </div>
      </article>
    </main>
  );
}
