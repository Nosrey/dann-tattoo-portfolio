import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { PortfolioGallery } from "@/components/gallery/PortfolioGallery";
import { ContactSection } from "@/components/sections/ContactSection";
import { getInstagramFeed } from "@/lib/instagram/provider";

// Revalidación periódica en caché (3 horas — dentro del rango de 1 a 6 h del alcance)
export const revalidate = 10800;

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
