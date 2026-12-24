import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { PortfolioGallery } from "@/components/gallery/PortfolioGallery";
import { ContactSection } from "@/components/sections/ContactSection";
import { getInstagramFeed } from "@/lib/instagram/provider";

// Render dinámico respaldado por caché interno de 1 h + verificación de firma `oe=` en Meta
// para evitar servir HTML viejo con URLs de Instagram caducadas (HTTP 403).
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const feed = await getInstagramFeed();

  return (
    <div className="flex min-h-screen flex-col bg-obsidian text-ink">
      <Header />

      <main className="flex-1">
        <Hero />
        <PortfolioGallery posts={feed.posts} source={feed.source} />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
