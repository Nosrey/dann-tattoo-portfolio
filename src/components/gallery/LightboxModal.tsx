"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Layers,
  Play,
  X,
} from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons/BrandIcons";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import type { PortfolioPost } from "@/types/portfolio";

interface LightboxModalProps {
  posts: PortfolioPost[];
  activeIndex: number;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

function formatPostDate(isoDate: string): string {
  try {
    return new Intl.DateTimeFormat("es-MX", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date(isoDate));
  } catch {
    return "";
  }
}

function stripHashtags(caption: string): string {
  return caption
    .replace(/#[\p{L}\p{N}_]+/gu, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function isPlayableVideoUrl(url: string): boolean {
  const lower = url.toLowerCase();
  return (
    lower.includes(".mp4") ||
    lower.includes(".webm") ||
    lower.includes(".mov") ||
    lower.includes("video")
  );
}

export function LightboxModal({
  posts,
  activeIndex,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const post = posts[activeIndex];
  const [slideIndex, setSlideIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const slides =
    post?.mediaType === "CAROUSEL_ALBUM" && post.children && post.children.length > 0
      ? post.children
      : post
        ? [
            {
              id: post.id,
              mediaType: post.mediaType === "VIDEO" ? ("VIDEO" as const) : ("IMAGE" as const),
              mediaUrl: post.mediaUrl,
              thumbnailUrl: post.thumbnailUrl,
            },
          ]
        : [];

  const currentSlide = slides[slideIndex] ?? slides[0];
  const hasMultipleSlides = slides.length > 1;
  const hasPrevPost = activeIndex > 0;
  const hasNextPost = activeIndex < posts.length - 1;

  // Reiniciar slide interno al cambiar de publicación
  useEffect(() => {
    setSlideIndex(0);
  }, [activeIndex]);

  // Bloquear scroll del documento y manejar atajos de teclado
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft" && activeIndex > 0) {
        onNavigate(activeIndex - 1);
      } else if (event.key === "ArrowRight" && activeIndex < posts.length - 1) {
        onNavigate(activeIndex + 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, onClose, onNavigate, posts.length]);

  if (!post || !currentSlide) return null;

  const cleanCaption = stripHashtags(post.caption);
  const formattedDate = formatPostDate(post.timestamp);
  const quoteMessage = `Hola, vi esta pieza en tu portafolio web de ${siteConfig.artist.brandName} (${post.permalink}) y me gustaría cotizar una idea similar.`;
  const showNativeVideo =
    currentSlide.mediaType === "VIDEO" && isPlayableVideoUrl(currentSlide.mediaUrl);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(delta) < 48) return;

    if (delta < 0) {
      // Deslizar izquierda -> siguiente
      if (hasMultipleSlides && slideIndex < slides.length - 1) {
        setSlideIndex((prev) => prev + 1);
      } else if (hasNextPost) {
        onNavigate(activeIndex + 1);
      }
    } else {
      // Deslizar derecha -> anterior
      if (hasMultipleSlides && slideIndex > 0) {
        setSlideIndex((prev) => prev - 1);
      } else if (hasPrevPost) {
        onNavigate(activeIndex - 1);
      }
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Detalle de publicación de ${siteConfig.artist.brandName}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/92 p-3 backdrop-blur-lg sm:p-6"
      onClick={onClose}
    >
      {/* Controles laterales entre publicaciones en escritorio */}
      {hasPrevPost && (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onNavigate(activeIndex - 1);
          }}
          aria-label="Publicación anterior"
          className="fixed left-4 top-1/2 z-50 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line-strong bg-surface/90 text-ink transition-colors hover:border-champagne hover:text-champagne lg:flex"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      )}

      {hasNextPost && (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onNavigate(activeIndex + 1);
          }}
          aria-label="Publicación siguiente"
          className="fixed right-4 top-1/2 z-50 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line-strong bg-surface/90 text-ink transition-colors hover:border-champagne hover:text-champagne lg:flex"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      )}

      {/* Contenedor principal del modal */}
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-line-strong bg-surface shadow-[0_32px_90px_rgba(0,0,0,0.85)] lg:grid lg:grid-cols-12"
      >
        {/* Botón cerrar */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar vista ampliada"
          className="absolute right-3.5 top-3.5 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-line-strong bg-obsidian/85 text-ink backdrop-blur-sm transition-colors hover:border-champagne hover:text-champagne"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Área visual (imagen / carrusel / reel) */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative flex aspect-[4/5] max-h-[52vh] w-full items-center justify-center bg-obsidian sm:max-h-[58vh] lg:col-span-7 lg:aspect-auto lg:h-[78vh] lg:max-h-[760px]"
        >
          {showNativeVideo ? (
            <video
              key={currentSlide.id}
              src={currentSlide.mediaUrl}
              poster={currentSlide.thumbnailUrl}
              controls
              playsInline
              autoPlay
              muted
              loop
              className="h-full w-full object-contain"
            />
          ) : (
            <Image
              key={currentSlide.id}
              src={currentSlide.thumbnailUrl || currentSlide.mediaUrl}
              alt={cleanCaption || `Trabajo de tatuaje de ${siteConfig.artist.brandName}`}
              fill
              unoptimized={(currentSlide.thumbnailUrl || currentSlide.mediaUrl).startsWith("http")}
              referrerPolicy="no-referrer"
              sizes="(max-width: 1024px) 95vw, 60vw"
              className="object-contain"
              priority
            />
          )}

          {/* Indicador de Reel cuando no hay stream MP4 nativo */}
          {currentSlide.mediaType === "VIDEO" && !showNativeVideo && (
            <a
              href={post.permalink}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-line-strong bg-obsidian/85 px-4 py-2 text-xs font-medium text-champagne backdrop-blur-md transition-colors hover:border-champagne"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              Ver Reel en Instagram
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}

          {/* Controles de carrusel interno */}
          {hasMultipleSlides && (
            <>
              <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-obsidian/80 px-3 py-1 text-[11px] font-medium text-ink backdrop-blur-sm">
                <Layers className="h-3.5 w-3.5 text-champagne" />
                <span>
                  {slideIndex + 1} / {slides.length}
                </span>
              </div>

              {slideIndex > 0 && (
                <button
                  type="button"
                  onClick={() => setSlideIndex((prev) => prev - 1)}
                  aria-label="Foto anterior del carrusel"
                  className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-line-strong bg-obsidian/80 text-ink backdrop-blur-sm transition-colors hover:border-champagne hover:text-champagne"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
              )}

              {slideIndex < slides.length - 1 && (
                <button
                  type="button"
                  onClick={() => setSlideIndex((prev) => prev + 1)}
                  aria-label="Foto siguiente del carrusel"
                  className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-line-strong bg-obsidian/80 text-ink backdrop-blur-sm transition-colors hover:border-champagne hover:text-champagne"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              )}

              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-line bg-obsidian/75 px-3 py-1.5 backdrop-blur-sm">
                {slides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setSlideIndex(idx)}
                    aria-label={`Ver lámina ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === slideIndex
                        ? "w-5 bg-champagne"
                        : "w-1.5 bg-ink-muted/60 hover:bg-ink-secondary"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Panel de detalle y acciones */}
        <div className="flex flex-1 flex-col justify-between overflow-y-auto border-t border-line p-5 sm:p-7 lg:col-span-5 lg:border-l lg:border-t-0">
          <div className="space-y-5">
            {/* Identidad y fecha */}
            <div className="flex items-center justify-between pr-10">
              <div>
                <p className="font-display text-2xl font-medium text-ink">
                  {siteConfig.artist.brandName}
                </p>
                <p className="text-xs tracking-[0.16em] uppercase text-champagne">
                  {siteConfig.artist.handle}
                </p>
              </div>
              {formattedDate && (
                <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
                  <Calendar className="h-3.5 w-3.5" />
                  {formattedDate}
                </span>
              )}
            </div>

            {/* Descripción */}
            <div className="border-t border-line pt-4">
              <p className="text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                {cleanCaption ||
                  "Trabajo reciente publicado en el portafolio oficial de Instagram."}
              </p>

              {post.hashtags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {post.hashtags.slice(0, 6).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-line bg-obsidian/70 px-2.5 py-1 text-[11px] text-ink-muted"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Botones de conversión y navegación */}
          <div className="mt-6 space-y-4 border-t border-line pt-5">
            <div className="flex flex-col gap-2.5">
              <a
                href={buildWhatsAppUrl(quoteMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-champagne px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-obsidian transition-colors hover:bg-champagne-hover"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Cotizar una idea similar
              </a>

              <a
                href={post.permalink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line-strong bg-obsidian px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-ink transition-colors hover:border-champagne/60 hover:text-champagne"
              >
                <InstagramIcon className="h-4 w-4" />
                Ver publicación en Instagram
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Paginación entre piezas */}
            <div className="flex items-center justify-between pt-1 text-xs text-ink-muted">
              <button
                type="button"
                disabled={!hasPrevPost}
                onClick={() => hasPrevPost && onNavigate(activeIndex - 1)}
                className="inline-flex items-center gap-1 text-ink-secondary transition-colors hover:text-champagne disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" />
                Anterior
              </button>

              <span>
                {activeIndex + 1} de {posts.length}
              </span>

              <button
                type="button"
                disabled={!hasNextPost}
                onClick={() => hasNextPost && onNavigate(activeIndex + 1)}
                className="inline-flex items-center gap-1 text-ink-secondary transition-colors hover:text-champagne disabled:cursor-not-allowed disabled:opacity-35"
              >
                Siguiente
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
