import { siteConfig } from "@/config/site";
import type { InstagramFeedResult, PortfolioPost } from "@/types/portfolio";
import { MOCK_INSTAGRAM_POSTS } from "@/lib/instagram/mock-data";
import {
  fetchMetaInstagramMedia,
  hasExpiredMetaUrls,
} from "@/lib/instagram/meta-client";
import {
  getActiveAccessToken,
  getBackupFeed,
  saveBackupFeed,
} from "@/lib/instagram/token-store";

interface MemoryFeedCache {
  posts: PortfolioPost[];
  fetchedAtMs: number;
  lastSyncedAt: string;
}

let memoryFeedCache: MemoryFeedCache | null = null;

export function extractHashtags(caption: string): string[] {
  const matches = caption.match(/#([\p{L}\p{N}_]+)/gu);
  if (!matches) return [];
  return Array.from(
    new Set(matches.map((tag) => tag.slice(1).toLowerCase()))
  );
}

export function applyGalleryFilters(posts: PortfolioPost[]): PortfolioPost[] {
  const { filterHashtag, includeReels, includeCarousels } = siteConfig.gallery;
  const normalizedFilterTag =
    filterHashtag?.replace(/^#/, "").toLowerCase() ?? null;

  return posts
    .filter((post) => {
      if (!includeReels && post.mediaType === "VIDEO") return false;
      if (!includeCarousels && post.mediaType === "CAROUSEL_ALBUM") return false;

      if (normalizedFilterTag) {
        const tags =
          post.hashtags.length > 0
            ? post.hashtags
            : extractHashtags(post.caption);
        if (!tags.includes(normalizedFilterTag)) return false;
      }

      return true;
    })
    .sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp));
}

/**
 * Capa única de obtención del portafolio de Instagram.
 * Garantiza que nunca se sirvan URLs firmadas de Meta expiradas (`oe=` vencido):
 * - Usa caché en memoria y Next Data Cache durante `revalidateSeconds` (1 h) mientras las URLs sigan vigentes.
 * - Si el caché venció o las firmas `oe=` están por caducar, consulta Meta en vivo con `no-store`.
 * - Si Meta falla temporalmente, degrada de forma segura al respaldo guardado.
 */
export async function getInstagramFeed(options?: {
  bypassCache?: boolean;
}): Promise<InstagramFeedResult> {
  const configuredProvider = (
    process.env.INSTAGRAM_PROVIDER ?? "mock"
  ).toLowerCase();
  const accessToken = await getActiveAccessToken();
  const ttlMs = siteConfig.gallery.revalidateSeconds * 1000;

  if (configuredProvider === "meta" && accessToken) {
    // 1. Caché rápido en memoria si no se forzó bypass, no superó el TTL y las firmas `oe=` siguen vigentes
    if (
      !options?.bypassCache &&
      memoryFeedCache &&
      Date.now() - memoryFeedCache.fetchedAtMs < ttlMs &&
      !hasExpiredMetaUrls(memoryFeedCache.posts)
    ) {
      return {
        posts: applyGalleryFilters(memoryFeedCache.posts),
        source: "meta",
        lastSyncedAt: memoryFeedCache.lastSyncedAt,
      };
    }

    try {
      let metaPosts = await fetchMetaInstagramMedia(accessToken, {
        bypassCache: options?.bypassCache,
      });

      // Si Next Data Cache devolvió URLs stale cuya firma `oe=` ya expiró, refrescar en vivo sin caché
      if (!options?.bypassCache && hasExpiredMetaUrls(metaPosts)) {
        metaPosts = await fetchMetaInstagramMedia(accessToken, {
          bypassCache: true,
        });
      }

      const nowIso = new Date().toISOString();
      memoryFeedCache = {
        posts: metaPosts,
        fetchedAtMs: Date.now(),
        lastSyncedAt: nowIso,
      };

      const filteredPosts = applyGalleryFilters(metaPosts);
      void saveBackupFeed(metaPosts);

      return {
        posts: filteredPosts,
        source: "meta",
        lastSyncedAt: nowIso,
      };
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Error consultando Meta API";
      console.error("[Instagram Meta Provider]", message);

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
