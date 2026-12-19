import { siteConfig } from "@/config/site";
import type { InstagramFeedResult, PortfolioPost } from "@/types/portfolio";
import { MOCK_INSTAGRAM_POSTS } from "@/lib/instagram/mock-data";
import { fetchMetaInstagramMedia } from "@/lib/instagram/meta-client";
import {
  getActiveAccessToken,
  getBackupFeed,
  saveBackupFeed,
} from "@/lib/instagram/token-store";

export function extractHashtags(caption: string): string[] {
  const matches = caption.match(/#([\p{L}\p{N}_]+)/gu);
  if (!matches) return [];
  return Array.from(
    new Set(matches.map((tag) => tag.slice(1).toLowerCase()))
  );
}

export function applyGalleryFilters(posts: PortfolioPost[]): PortfolioPost[] {
  const { filterHashtag, includeReels, includeCarousels } = siteConfig.gallery;
  const normalizedFilterTag = filterHashtag?.replace(/^#/, "").toLowerCase() ?? null;

  return posts
    .filter((post) => {
      if (!includeReels && post.mediaType === "VIDEO") return false;
      if (!includeCarousels && post.mediaType === "CAROUSEL_ALBUM") return false;

      if (normalizedFilterTag) {
        const tags =
          post.hashtags.length > 0 ? post.hashtags : extractHashtags(post.caption);
        if (!tags.includes(normalizedFilterTag)) return false;
      }

      return true;
    })
    .sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp));
}

/**
 * Capa única de obtención del portafolio de Instagram.
 * - Si INSTAGRAM_PROVIDER="meta" y hay token configurado: consulta la API oficial
 *   con caché ISR cada 3 h y respaldo automático en caso de error de Meta.
 * - En caso contrario: sirve los datos de demostración locales para desarrollo/revisión.
 */
export async function getInstagramFeed(options?: {
  bypassCache?: boolean;
}): Promise<InstagramFeedResult> {
  const configuredProvider = (
    process.env.INSTAGRAM_PROVIDER ?? "mock"
  ).toLowerCase();
  const accessToken = await getActiveAccessToken();

  if (configuredProvider === "meta" && accessToken) {
    try {
      const metaPosts = await fetchMetaInstagramMedia(accessToken, {
        bypassCache: options?.bypassCache,
      });
      const filteredPosts = applyGalleryFilters(metaPosts);

      // Guardar copia de seguridad por si Meta presenta caídas temporales
      void saveBackupFeed(filteredPosts);

      return {
        posts: filteredPosts,
        source: "meta",
        lastSyncedAt: new Date().toISOString(),
      };
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Error consultando Meta API";
      console.error("[Instagram Meta Provider]", message);

      // Intentar servir la última copia válida en caché antes de degradar
      const backup = await getBackupFeed();
      if (backup && backup.posts.length > 0) {
        return {
          posts: applyGalleryFilters(backup.posts),
          source: "fallback",
          lastSyncedAt: backup.savedAt,
          error: message,
        };
      }

      return {
        posts: applyGalleryFilters(MOCK_INSTAGRAM_POSTS),
        source: "fallback",
        lastSyncedAt: new Date().toISOString(),
        error: message,
      };
    }
  }

  return {
    posts: applyGalleryFilters(MOCK_INSTAGRAM_POSTS),
    source: "mock",
    lastSyncedAt: new Date().toISOString(),
  };
}
