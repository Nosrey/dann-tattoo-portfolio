"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Layers, Play, Plus } from "lucide-react";
import { InstagramIcon } from "@/components/icons/BrandIcons";
import { LightboxModal } from "@/components/gallery/LightboxModal";
import { siteConfig } from "@/config/site";
import type { InstagramFeedResult, MediaType, PortfolioPost } from "@/types/portfolio";

interface PortfolioGalleryProps {
  posts: PortfolioPost[];
  source: InstagramFeedResult["source"];
}

type FilterOption = "ALL" | MediaType;

const FILTER_LABELS: Record<FilterOption, string> = {
  ALL: "Todos",
  IMAGE: "Fotografías",
  CAROUSEL_ALBUM: "Carruseles",
  VIDEO: "Reels",
};

function cleanPreviewCaption(caption: string): string {
  return caption
    .replace(/#[\p{L}\p{N}_]+/gu, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

export function PortfolioGallery({ posts, source }: PortfolioGalleryProps) {
  const { artist, gallery } = siteConfig;
  const [livePosts, setLivePosts] = useState<PortfolioPost[]>(posts);
  const [activeFilter, setActiveFilter] = useState<FilterOption>("ALL");
  const [visibleCount, setVisibleCount] = useState(gallery.initialVisibleCount);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const hasAttemptedRefreshRef = useRef(false);

  useEffect(() => {
    setLivePosts(posts);
  }, [posts]);

  const handleImageError = useCallback(async () => {
    if (hasAttemptedRefreshRef.current || source !== "meta") return;
    hasAttemptedRefreshRef.current = true;
    try {
      const response = await fetch("/api/instagram/feed?fresh=1", {
        cache: "no-store",
      });
      if (!response.ok) return;
      const data = (await response.json()) as {
        ok?: boolean;
        posts?: PortfolioPost[];
      };
      if (data.ok && Array.isArray(data.posts) && data.posts.length > 0) {
        setLivePosts(data.posts);
      }
    } catch {
      // Silencioso: evita romper la interfaz si hay error de red temporal
    }
  }, [source]);

  const availableFilters = useMemo(() => {
    const counts: Record<FilterOption, number> = {
      ALL: livePosts.length,
      IMAGE: 0,
      CAROUSEL_ALBUM: 0,
      VIDEO: 0,
    };

    for (const post of livePosts) {
      counts[post.mediaType] += 1;
    }

    const order: FilterOption[] = ["ALL", "IMAGE", "CAROUSEL_ALBUM", "VIDEO"];
    return order
      .filter((key) => key === "ALL" || counts[key] > 0)
      .map((key) => ({ key, label: FILTER_LABELS[key], count: counts[key] }));
  }, [livePosts]);

  const sortedPosts = useMemo(() => {
    return [...livePosts].sort(
      (a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp)
    );
  }, [livePosts]);

  const filteredPosts = useMemo(() => {
    if (activeFilter === "ALL") return sortedPosts;
    return sortedPosts.filter((post) => post.mediaType === activeFilter);
  }, [activeFilter, sortedPosts]);

  const visiblePosts = filteredPosts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredPosts.length;

  const handleFilterChange = (nextFilter: FilterOption) => {
    setActiveFilter(nextFilter);
    setVisibleCount(gallery.initialVisibleCount);
    setLightboxIndex(null);
  };

  return (
    <section
      id="galeria"
      className="scroll-mt-20 border-b border-line py-20 sm:py-28"
    >
      <div className="section-shell">
        {/* Encabezado de sección */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xs font-medium tracking-[0.24em] uppercase text-champagne">
                Portafolio · {artist.handle}
              </p>
              {source !== "meta" && (
                <span className="rounded-full border border-line bg-surface px-2.5 py-0.5 text-[10px] tracking-[0.14em] uppercase text-ink-muted">
                  Vista previa · Feed demo
                </span>
              )}
            </div>
            <h2 className="mt-2 font-display text-4xl font-medium text-ink sm:text-5xl">
              Trabajos recientes
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Selección actualizada automáticamente desde Instagram. Haz clic en
              cualquier pieza para ver los detalles, deslizar carruseles o
              cotizar una idea similar.
            </p>
          </div>

          <a
            href={artist.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-line-strong bg-surface px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-ink transition-colors hover:border-champagne/60 hover:text-champagne"
          >
            <InstagramIcon className="h-4 w-4 text-champagne" />
            Seguir {artist.handle}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Barra de filtros por tipo de publicación */}
        {availableFilters.length > 2 && (
          <div
            role="tablist"
            aria-label="Filtrar publicaciones por formato"
            className="mt-8 flex flex-wrap items-center gap-2"
          >
            {availableFilters.map((filter) => {
              const isSelected = activeFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleFilterChange(filter.key)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-colors ${
                    isSelected
                      ? "bg-champagne text-obsidian"
                      : "border border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink"
                  }`}
                >
                  <span>{filter.label}</span>
                  <span
                    className={`text-[11px] ${
                      isSelected ? "text-obsidian/75" : "text-ink-muted"
                    }`}
                  >
                    {filter.count}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Cuadrícula de portafolio */}
        {visiblePosts.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-line bg-surface/60 px-6 py-16 text-center">
            <p className="font-display text-2xl text-ink">
              Aún no hay publicaciones disponibles en esta vista.
            </p>
            <p className="mt-2 text-sm text-ink-secondary">
              Puedes ver el trabajo más reciente directamente en Instagram.
            </p>
            <a
              href={artist.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-champagne px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-obsidian transition-colors hover:bg-champagne-hover"
            >
              <InstagramIcon className="h-4 w-4" />
              Ir a {artist.handle}
            </a>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {visiblePosts.map((post, index) => {
              const previewUrl = post.thumbnailUrl || post.mediaUrl;
              const previewText = cleanPreviewCaption(post.caption);
              const slideCount = post.children?.length ?? 0;

              return (
                <button
                  key={post.id}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Ampliar trabajo: ${previewText || `pieza ${index + 1}`}`}
                  className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-line bg-surface text-left transition-colors hover:border-champagne/50 focus-visible:ring-2 focus-visible:ring-champagne"
                >
                  <Image
                    src={previewUrl}
                    alt={previewText || `Tatuaje de ${artist.brandName}`}
                    fill
                    loading="lazy"
                    unoptimized={previewUrl.startsWith("http")}
                    referrerPolicy="no-referrer"
                    onError={() => {
                      void handleImageError();
                    }}
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />

                  {/* Insignia de carrusel o Reel */}
                  {post.mediaType === "CAROUSEL_ALBUM" && (
                    <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full border border-line-strong bg-obsidian/75 px-2.5 py-1 text-[10px] font-medium text-ink backdrop-blur-sm">
                      <Layers className="h-3 w-3 text-champagne" />
                      {slideCount > 1 && <span>{slideCount}</span>}
                    </span>
                  )}

                  {post.mediaType === "VIDEO" && (
                    <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full border border-line-strong bg-obsidian/75 px-2.5 py-1 text-[10px] font-medium tracking-wider uppercase text-ink backdrop-blur-sm">
                      <Play className="h-3 w-3 fill-champagne text-champagne" />
                      Reel
                    </span>
                  )}

                  {/* Overlay sutil en hover */}
                  <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-obsidian/90 via-obsidian/20 to-transparent p-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:p-4">
                    <p className="line-clamp-2 text-xs leading-relaxed text-ink">
                      {previewText}
                    </p>
                    <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold tracking-[0.18em] uppercase text-champagne">
                      Ver detalle
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Controles inferiores: cargar más y perfil */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 sm:flex-row">
          <p className="text-xs tracking-wide text-ink-muted">
            Mostrando <span className="text-ink-secondary">{visiblePosts.length}</span> de{" "}
            <span className="text-ink-secondary">{filteredPosts.length}</span>{" "}
            publicaciones
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {hasMore && (
              <button
                type="button"
                onClick={() =>
                  setVisibleCount((prev) => prev + gallery.loadMoreStep)
                }
                className="inline-flex items-center gap-2 rounded-full bg-champagne px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-obsidian transition-colors hover:bg-champagne-hover"
              >
                <Plus className="h-4 w-4" />
                Cargar más trabajos
              </button>
            )}

            <a
              href={artist.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-ink transition-colors hover:border-champagne/60 hover:text-champagne"
            >
              Ver más en Instagram
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <LightboxModal
          posts={filteredPosts}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={(nextIndex) => setLightboxIndex(nextIndex)}
        />
      )}
    </section>
  );
}
