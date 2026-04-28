import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getJournalEntryBySlug, getAllJournalEntries } from "@/lib/data/journal";
import { ArrowLeft, Calendar } from "@phosphor-icons/react/ssr";
import { Breadcrumbs } from "@/components/lumen/breadcrumbs";
import { SanitizedContent } from "@/components/lumen/sanitized-content";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const entries = await getAllJournalEntries();
  return entries.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = await getJournalEntryBySlug(slug);
  if (!entry) return { title: "Not Found" };
  return {
    title: entry.title,
    description: entry.excerpt,
    openGraph: {
      title: entry.title,
      description: entry.excerpt,
      type: "article",
      images: [{ url: entry.coverImage, width: entry.coverWidth, height: entry.coverHeight, alt: entry.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: entry.title,
      description: entry.excerpt,
      images: [entry.coverImage],
    },
  };
}

export default async function JournalArticlePage({ params }: Props) {
  const { slug } = await params;
  const entry = await getJournalEntryBySlug(slug);
  if (!entry) notFound();

  return (
    <main id="main-content" className="overflow-x-hidden w-full max-w-full">
      <article className="max-w-[800px] mx-auto px-6 lg:px-16 pt-32 pb-32">
        <Breadcrumbs items={[
          { label: "Journal", href: "/journal" },
          { label: entry.category, href: `/journal` },
          { label: entry.title, href: `/journal/${entry.slug}` },
        ]} />
        <Link
          href="/journal"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 mb-12 font-sans"
        >
          <ArrowLeft className="size-4" weight="light" />
          Back to Journal
        </Link>

        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-muted/30 text-gold text-xs font-medium tracking-[0.2em] uppercase font-sans mb-6">
          {entry.category}
        </span>

        <h1 className="font-heading text-4xl md:text-6xl tracking-tight text-balance mb-6">
          {entry.title}
        </h1>

        <div className="flex items-center gap-4 mb-12 text-sm text-muted-foreground font-sans">
          <span>{entry.author}</span>
          <span>&middot;</span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="size-3.5" weight="light" />
            {entry.date}
          </span>
        </div>

        <div className="p-1.5 rounded-[2rem] bg-secondary/30 ring-1 ring-border mb-16">
          <div className="overflow-hidden rounded-[calc(2rem-0.375rem)] aspect-[16/7] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
            <Image
              src={entry.coverImage}
              alt={entry.title}
              width={entry.coverWidth}
              height={entry.coverHeight}
              priority
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <SanitizedContent html={entry.content} />

        <footer className="mt-24 pt-12 border-t border-border">
          <Link
            href="/journal"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-gold transition-colors duration-300 font-sans"
          >
            <ArrowLeft className="size-4" weight="light" />
            More from the Journal
          </Link>
        </footer>
      </article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: entry.title,
            author: { "@type": "Person", name: entry.author },
            datePublished: entry.date,
            description: entry.excerpt,
            image: entry.coverImage,
          }),
        }}
      />
    </main>
  );
}
