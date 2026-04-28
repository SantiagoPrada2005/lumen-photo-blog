"use client";

import DOMPurify from "isomorphic-dompurify";

export function SanitizedContent({ html }: { html: string }) {
  const clean = DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ["p", "h2", "h3", "h4", "ul", "ol", "li", "strong", "em", "a", "blockquote", "code", "pre", "br", "hr", "img", "figure", "figcaption"],
    ALLOWED_ATTR: ["href", "src", "alt", "title", "class"],
  });

  return (
    <div
      className="prose prose-lg prose-stone max-w-none font-sans
        prose-headings:font-heading prose-headings:tracking-tight
        prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-4
        prose-p:leading-relaxed prose-p:text-foreground/80 prose-p:mb-6
        prose-strong:text-foreground
        [&_p:first-of-type]:text-lg [&_p:first-of-type]:text-foreground/90"
      dangerouslySetInnerHTML={{ __html: clean }}
    />
  );
}
