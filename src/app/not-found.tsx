import Link from "next/link";
import { Compass } from "@phosphor-icons/react/ssr";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="min-h-[100dvh] flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 mx-auto mb-8 rounded-full bg-gold-muted/20 flex items-center justify-center">
          <Compass className="size-10 text-gold" weight="light" />
        </div>
        <h1 className="font-heading text-5xl md:text-7xl tracking-tight mb-4">404</h1>
        <p className="text-xl text-muted-foreground font-heading mb-2">Page not found</p>
        <p className="text-sm text-muted-foreground/60 font-sans mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Button className="rounded-full px-8" render={<Link href="/" />}>
          Back to Gallery
        </Button>
      </div>
    </main>
  );
}
