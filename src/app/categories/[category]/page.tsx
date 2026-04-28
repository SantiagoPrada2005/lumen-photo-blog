import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllCategories } from "@/lib/data/categories";
import { getAllPhotos, getPhotosByCategory } from "@/lib/data/photos";
import { ArrowLeft, Eye, Heart, CaretLeft, CaretRight } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";

const PAGE_SIZE = 12;

interface Props {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateStaticParams() {
  const cats = await getAllCategories();
  return cats.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const cats = await getAllCategories();
  const cat = cats.find((c) => c.slug === category);
  if (!cat) return { title: "Category Not Found — LUMEN" };
  return {
    title: `${cat.name} Photography — LUMEN`,
    description: cat.description,
  };
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { category } = await params;
  const { page: pageParam } = await searchParams;
  const cats = await getAllCategories();
  const cat = cats.find((c) => c.slug === category);
  if (!cat && category !== "all") notFound();

  const allPhotos =
    category === "all" ? await getAllPhotos() : await getPhotosByCategory(category);

  const currentPage = Math.max(1, parseInt(pageParam || "1", 10));
  const totalPages = Math.max(1, Math.ceil(allPhotos.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const start = (safePage - 1) * PAGE_SIZE;
  const photos = allPhotos.slice(start, start + PAGE_SIZE);

  return (
    <main id="main-content" className="overflow-x-hidden w-full max-w-full">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-16 pt-32 pb-32">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 mb-8 font-sans"
        >
          <ArrowLeft className="size-4" weight="light" /> Back to Gallery
        </Link>

        {/* Filter pills */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-16 scrollbar-none">
          {cats.map((c) => (
            <Link
              key={c.slug}
              href={`/categories/${c.slug}`}
              className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-sans transition-all duration-300 ${
                c.slug === category
                  ? "bg-foreground text-background"
                  : "bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80"
              }`}
            >
              {c.name}
            </Link>
          ))}
        </div>

        <h1 className="font-heading text-4xl md:text-6xl tracking-tight mb-4">
          {cat?.name || "All Works"}
        </h1>
        <p className="text-lg text-muted-foreground mb-12 font-sans">
          {cat?.description || "The complete archive"} &middot; {allPhotos.length}{" "}
          photograph{allPhotos.length !== 1 ? "s" : ""}
        </p>

        {photos.length === 0 ? (
          <div className="text-center py-32">
            <p className="text-xl text-muted-foreground font-heading mb-2">
              Nothing in this category yet
            </p>
            <p className="text-sm text-muted-foreground/60 font-sans">
              New works are being added. Check back soon.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {photos.map((photo) => (
                <Link
                  key={photo.id}
                  href={`/photo/${photo.id}`}
                  className="group block"
                >
                  <div className="p-1.5 rounded-[1.5rem] bg-secondary/30 ring-1 ring-border/50 group-hover:ring-gold-muted/50 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]">
                    <div className="relative overflow-hidden rounded-[calc(1.5rem-0.375rem)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
                      <Image
                        src={photo.src}
                        alt={photo.title}
                        width={photo.width}
                        height={photo.height}
                        className="w-full aspect-[4/5] object-cover transition-all duration-1000 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]">
                        <div className="absolute bottom-0 left-0 right-0 p-5 flex items-end justify-between">
                          <div>
                            <p className="text-white font-heading text-base font-semibold">
                              {photo.title}
                            </p>
                            <p className="text-white/70 text-sm font-sans">
                              {photo.artist}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md text-white text-xs">
                              <Eye className="size-3" weight="light" />{" "}
                              {photo.views >= 1000
                                ? `${(photo.views / 1000).toFixed(1)}k`
                                : photo.views}
                            </span>
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md text-white text-xs">
                              <Heart className="size-3" weight="light" />{" "}
                              {photo.likes}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Pagination controls */}
            {totalPages > 1 && (
              <nav aria-label="Pagination" className="flex items-center justify-center gap-4 mt-16">
                {safePage > 1 ? (
                  <Link
                    href={`/categories/${category}?page=${safePage - 1}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-secondary text-sm font-sans text-muted-foreground hover:text-foreground hover:bg-gold-muted/30 transition-all duration-300"
                  >
                    <CaretLeft className="size-4" weight="light" />
                    Previous
                  </Link>
                ) : (
                  <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-sans text-muted-foreground/30 cursor-not-allowed">
                    <CaretLeft className="size-4" weight="light" />
                    Previous
                  </span>
                )}
                <span className="text-sm text-muted-foreground font-sans">
                  Page {safePage} of {totalPages}
                </span>
                {safePage < totalPages ? (
                  <Link
                    href={`/categories/${category}?page=${safePage + 1}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-secondary text-sm font-sans text-muted-foreground hover:text-foreground hover:bg-gold-muted/30 transition-all duration-300"
                  >
                    Next
                    <CaretRight className="size-4" weight="light" />
                  </Link>
                ) : (
                  <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-sans text-muted-foreground/30 cursor-not-allowed">
                    Next
                    <CaretRight className="size-4" weight="light" />
                  </span>
                )}
              </nav>
            )}
          </>
        )}
      </div>
    </main>
  );
}
