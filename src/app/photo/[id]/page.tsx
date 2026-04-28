import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getPhotoById, getRelatedPhotos, getAllPhotos } from "@/lib/data/photos";
import { getPhotographerBySlug } from "@/lib/data/photographers";
import { ArrowLeft, Camera, Heart, Eye, Calendar } from "@phosphor-icons/react/ssr";
import { Breadcrumbs } from "@/components/lumen/breadcrumbs";
import { ShareButtons } from "@/components/lumen/share-buttons";
import { normalizeExif } from "@/lib/exif";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const photos = await getAllPhotos();
  return photos.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const photo = await getPhotoById(id);
  if (!photo) return { title: "Not Found" };
  return {
    title: photo.title,
    description: photo.description,
    openGraph: {
      title: `${photo.title} by ${photo.artist}`,
      description: photo.description,
      type: "article",
      images: [{ url: photo.srcFull, width: photo.width, height: photo.height, alt: photo.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${photo.title} by ${photo.artist}`,
      description: photo.description,
      images: [photo.srcFull],
    },
  };
}

export default async function PhotoPage({ params }: Props) {
  const { id } = await params;
  const photo = await getPhotoById(id);
  if (!photo) notFound();

  const relatedPhotos = await getRelatedPhotos(photo.related);
  const photographer = await getPhotographerBySlug(photo.artistSlug);

  return (
    <main id="main-content" className="overflow-x-hidden w-full max-w-full">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-16 pt-32 pb-24">
        <Breadcrumbs items={[
          { label: "Gallery", href: "/" },
          { label: photo.category, href: `/categories/${photo.category.toLowerCase()}` },
          { label: photo.title, href: `/photo/${photo.id}` },
        ]} />
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 mb-12 font-sans"
        >
          <ArrowLeft className="size-4" weight="light" />
          Back to Gallery
        </Link>

        <ShareButtons url={`/photo/${photo.id}`} title={`${photo.title} by ${photo.artist}`} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          {/* Image — double-bezel */}
          <div className="lg:col-span-8">
            <div className="p-1.5 rounded-[2rem] bg-secondary/30 ring-1 ring-border">
              <div className="overflow-hidden rounded-[calc(2rem-0.375rem)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
                <Image
                  src={photo.srcFull}
                  alt={photo.title}
                  width={photo.width}
                  height={photo.height}
                  priority
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>

          {/* Metadata */}
          <div className="lg:col-span-4 flex flex-col gap-8">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-muted/30 text-gold text-xs font-medium tracking-[0.2em] uppercase font-sans mb-4">
                {photo.category}
              </span>
              <h1 className="font-heading text-4xl md:text-5xl tracking-tight mb-3">
                {photo.title}
              </h1>
              {photographer && (
                <Link
                  href={`/photographers/${photo.artistSlug}`}
                  className="text-lg text-muted-foreground hover:text-gold transition-colors duration-300 font-sans"
                >
                  by {photo.artist}
                </Link>
              )}
            </div>

            <div className="flex gap-4">
              <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground font-sans">
                <Eye className="size-4" weight="light" /> {photo.views.toLocaleString()}
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground font-sans">
                <Heart className="size-4" weight="light" /> {photo.likes.toLocaleString()}
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground font-sans">
                <Calendar className="size-4" weight="light" /> {photo.date}
              </span>
            </div>

            <p className="text-base text-foreground/80 leading-relaxed font-sans">
              {photo.description}
            </p>

            {/* EXIF */}
            <div className="pt-6 border-t border-border">
              <p className="text-xs font-medium tracking-[0.15em] uppercase text-muted-foreground mb-4 font-sans flex items-center gap-2">
                <Camera className="size-3.5" weight="light" /> Technical Details
              </p>
              <dl className="grid grid-cols-2 gap-y-3 gap-x-6">
                {Object.entries(normalizeExif(photo.exif)).map(([key, value]) => (
                  <div key={key}>
                    <dt className="text-xs text-muted-foreground uppercase font-sans">{key}</dt>
                    <dd className="text-sm font-mono text-foreground/80">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Related photos */}
        {relatedPhotos.length > 0 && (
          <section className="mt-32">
            <h2 className="font-heading text-3xl tracking-tight mb-10">
              More from this <span className="text-gold italic">series</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPhotos.map((related) => (
                <Link
                  key={related.id}
                  href={`/photo/${related.id}`}
                  className="group block"
                >
                  <div className="p-1.5 rounded-[1.5rem] bg-secondary/30 ring-1 ring-border/50 group-hover:ring-gold-muted/50 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]">
                    <div className="overflow-hidden rounded-[calc(1.5rem-0.375rem)] aspect-[4/3] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
                      <Image
                        src={related.src}
                        alt={related.title}
                        width={related.width}
                        height={related.height}
                        className="w-full h-full object-cover transition-all duration-1000 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                  </div>
                  <p className="mt-3 ml-2 font-heading text-base font-medium text-foreground">
                    {related.title}
                  </p>
                  <p className="ml-2 text-sm text-muted-foreground font-sans">
                    {related.artist}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ImageObject",
            name: photo.title,
            creator: { "@type": "Person", name: photo.artist },
            dateCreated: photo.date,
            description: photo.description,
            contentUrl: photo.srcFull,
            thumbnailUrl: photo.src,
          }),
        }}
      />
    </main>
  );
}
