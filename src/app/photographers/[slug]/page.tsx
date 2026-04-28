import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getAllPhotographers, getPhotographerBySlug } from "@/lib/data/photographers";
import { getAllPhotos } from "@/lib/data/photos";
import { ArrowLeft } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const photographers = await getAllPhotographers();
  return photographers.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const photographer = await getPhotographerBySlug(slug);
  if (!photographer) return { title: "Not Found" };
  return {
    title: photographer.name,
    description: photographer.bio.slice(0, 160),
    openGraph: {
      title: photographer.name,
      description: photographer.bio.slice(0, 160),
      type: "profile",
    },
  };
}

export default async function PhotographerPage({ params }: Props) {
  const { slug } = await params;
  const photographer = await getPhotographerBySlug(slug);
  if (!photographer) notFound();

  const allPhotos = await getAllPhotos();
  const photos = allPhotos.filter((p) => p.artistSlug === slug);

  return (
    <main id="main-content" className="overflow-x-hidden w-full max-w-full">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-16 pt-32 pb-24">
        <Link
          href="/about"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 mb-12 font-sans"
        >
          <ArrowLeft className="size-4" weight="light" />
          Back to About
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 mb-24">
          <div className="md:col-span-5">
            <div className="p-1.5 rounded-[2rem] bg-secondary/50 ring-1 ring-border">
              <div className="overflow-hidden rounded-[calc(2rem-0.375rem)] aspect-[4/5] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
                <Image
                  src={photographer.image}
                  alt={photographer.name}
                  width={400}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
          <div className="md:col-span-7 flex flex-col justify-center">
            <p className="text-sm text-gold font-medium tracking-[0.15em] uppercase font-sans mb-3">
              {photographer.specialty}
            </p>
            <h1 className="font-heading text-4xl md:text-6xl tracking-tight mb-4">{photographer.name}</h1>
            <p className="text-sm text-muted-foreground mb-8 font-sans">{photographer.location}</p>
            <blockquote className="text-xl text-muted-foreground italic leading-relaxed font-heading mb-8 border-l-2 border-gold pl-6">
              &ldquo;{photographer.quote}&rdquo;
            </blockquote>
            <p className="text-base text-foreground/80 leading-relaxed font-sans max-w-[60ch]">
              {photographer.bio}
            </p>
          </div>
        </div>

        {photos.length > 0 && (
          <section>
            <h2 className="font-heading text-3xl tracking-tight mb-10">
              Works by <span className="text-gold italic">{photographer.name}</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {photos.map((photo) => (
                <Link key={photo.id} href={`/photo/${photo.id}`} className="group block">
                  <div className="p-1.5 rounded-[1.5rem] bg-secondary/30 ring-1 ring-border/50 group-hover:ring-gold-muted/50 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]">
                    <div className="overflow-hidden rounded-[calc(1.5rem-0.375rem)] aspect-[4/5] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
                      <Image
                        src={photo.src}
                        alt={photo.title}
                        width={photo.width}
                        height={photo.height}
                        className="w-full h-full object-cover transition-all duration-1000 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    </div>
                  </div>
                  <p className="mt-3 ml-2 font-heading text-base font-medium text-foreground">{photo.title}</p>
                  <p className="ml-2 text-sm text-muted-foreground font-sans">{photo.category}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
