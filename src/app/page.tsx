import { Hero } from "@/components/lumen/hero";
import { Gallery } from "@/components/lumen/gallery";
import { Featured } from "@/components/lumen/featured";

export default function Home() {
  return (
    <main id="main-content" className="overflow-x-hidden w-full max-w-full">
      <Hero />
      <Gallery />
      <Featured />
    </main>
  );
}
