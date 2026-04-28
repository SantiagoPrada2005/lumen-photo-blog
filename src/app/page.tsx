import { Nav } from "@/components/lumen/nav";
import { Hero } from "@/components/lumen/hero";
import { Gallery } from "@/components/lumen/gallery";
import { Featured } from "@/components/lumen/featured";
import { Footer } from "@/components/lumen/footer";

export default function Home() {
  return (
    <>
      <div aria-hidden="true" className="noise-overlay" />
      <Nav />
      <main className="overflow-x-hidden w-full max-w-full">
        <Hero />
        <Gallery />
        <Featured />
      </main>
      <Footer />
    </>
  );
}
