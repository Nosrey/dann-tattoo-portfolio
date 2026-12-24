import { siteConfig } from "@/config/site";
import type {
  InstagramMediaChild,
  MediaType,
  PortfolioPost,
} from "@/types/portfolio";

export type MetaApiMode = "instagram_login" | "facebook_graph";

interface MetaChildItem {
  id: string;
  media_type: "IMAGE" | "VIDEO";
  media_url?: string;
  thumbnail_url?: string;
}

interface MetaMediaItem {
  id: string;
  caption?: string;
  media_type: MediaType;
  media_url?: string;
  thumbnail_url?: string;
  permalink: string;
  timestamp: string;
  children?: {
    data?: MetaChildItem[];
  };
}

interface MetaMediaResponse {
  data?: MetaMediaItem[];
  paging?: {
    next?: string;
  };
  error?: {
    message?: string;
    type?: string;
    code?: number;
  };
}

interface MetaRefreshResponse {
  access_token?: string;
  token_type?: string;
  expires_in?: number;
  error?: {
    message?: string;
    code?: number;
  };
}

export const INSTAGRAM_CACHE_TAG = "instagram-feed";
const META_GRAPH_VERSION = "v22.0";

export function getMetaApiMode(): MetaApiMode {
  const mode = process.env.INSTAGRAM_API_MODE?.trim().toLowerCase();
  if (mode === "facebook_graph") return "facebook_graph";
  return "instagram_login";
}

function extractHashtagsFromCaption(caption: string): string[] {
  const matches = caption.match(/#([\p{L}\p{N}_]+)/gu);
  if (!matches) return [];
  return Array.from(new Set(matches.map((tag) => tag.slice(1).toLowerCase())));
}

function isVideoAssetUrl(url?: string): boolean {
  if (!url) return false;
  const lower = url.toLowerCase();
  return lower.includes(".mp4") || lower.includes(".mov") || lower.includes(".webm");
}

/**
 * Extrae el timestamp de expiración (`oe=<hex>`) de las URLs firmadas del CDN de Meta.
 * Devuelve null si la URL no contiene firma `oe`.
 */
export function getMetaUrlExpiryMs(url?: string): number | null {
  if (!url || !url.startsWith("http")) return null;
  try {
    const parsed = new URL(url);
    const oeHex = parsed.searchParams.get("oe");
    if (!oeHex || !/^[0-9a-f]+$/i.test(oeHex)) return null;
    const epochSeconds = Number.parseInt(oeHex, 16);
    if (!Number.isFinite(epochSeconds)) return null;
    return epochSeconds * 1000;
  } catch {
    return null;
  }
}

/**
 * Comprueba si alguna URL firmada del feed ya caducó o está a menos de `bufferMs` de caducar.
 */
export function hasExpiredMetaUrls(
  posts: PortfolioPost[],
  bufferMs = 20 * 60 * 1000
): boolean {
  const threshold = Date.now() + bufferMs;

  for (const post of posts) {
    const candidateUrls = [post.thumbnailUrl, post.mediaUrl];
    for (const url of candidateUrls) {
      const expiry = getMetaUrlExpiryMs(url);
      if (expiry !== null && expiry <= threshold) {
        return true;
      }
    }
  }

  return false;
}

function normalizeMetaItem(item: MetaMediaItem): PortfolioPost | null {
  const children: InstagramMediaChild[] | undefined =
    item.media_type === "CAROUSEL_ALBUM" && item.children?.data?.length
      ? item.children.data
          .filter((child) => Boolean(child.media_url || child.thumbnail_url))
          .map((child) => ({
            id: child.id,
            mediaType: child.media_type,
            mediaUrl: child.media_url || child.thumbnail_url || "",
            thumbnailUrl: child.thumbnail_url,
          }))
      : undefined;

  // Asegurar que la miniatura de portada nunca sea un .mp4 directo
  let safeCoverThumb = item.thumbnail_url;
  if (!safeCoverThumb && item.media_type === "CAROUSEL_ALBUM" && children?.length) {
    const firstImageChild = children.find(
      (c) => c.mediaType === "IMAGE" && !isVideoAssetUrl(c.mediaUrl)
    );
    const firstThumbChild = children.find((c) => Boolean(c.thumbnailUrl));
    if (isVideoAssetUrl(item.media_url)) {
      safeCoverThumb =
        firstImageChild?.mediaUrl || firstThumbChild?.thumbnailUrl;
    }
  }

  const displayMediaUrl = item.media_url || safeCoverThumb;
  if (!displayMediaUrl) return null;

  const caption = item.caption ?? "";

  return {
    id: item.id,
    mediaType: item.media_type,
    mediaUrl: displayMediaUrl,
    thumbnailUrl: safeCoverThumb,
    permalink: item.permalink,
    caption,
    timestamp: item.timestamp,
    hashtags: extractHashtagsFromCaption(caption),
    children,
  };
}

/**
 * Consulta la API oficial de Meta (Instagram API con Instagram Login o Facebook Graph API)
 * paginando hasta `maxPages` para no perder publicaciones etiquetadas con `#job`.
 */
export async function fetchMetaInstagramMedia(
  accessToken: string,
  options?: { bypassCache?: boolean; limit?: number; maxPages?: number }
): Promise<PortfolioPost[]> {
  const apiMode = getMetaApiMode();
  const limit = options?.limit ?? 100;
  const maxPages = options?.maxPages ?? 4;
  const fields =
    "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,children{id,media_type,media_url,thumbnail_url}";

  let endpoint: string;
  if (apiMode === "facebook_graph") {
    const userId = process.env.INSTAGRAM_USER_ID?.trim();
    if (!userId) {
      throw new Error(
        "Falta INSTAGRAM_USER_ID para el modo facebook_graph."
      );
    }
    endpoint = `https://graph.facebook.com/${META_GRAPH_VERSION}/${encodeURIComponent(userId)}/media`;
  } else {
    endpoint = `https://graph.instagram.com/${META_GRAPH_VERSION}/me/media`;
  }

  const initialUrl = new URL(endpoint);
  initialUrl.searchParams.set("fields", fields);
  initialUrl.searchParams.set("limit", String(limit));
  initialUrl.searchParams.set("access_token", accessToken);

  const fetchOptions: RequestInit & {
    next?: { revalidate?: number; tags?: string[] };
  } = options?.bypassCache
    ? { cache: "no-store" }
    : {
        next: {
          revalidate: siteConfig.gallery.revalidateSeconds,
          tags: [INSTAGRAM_CACHE_TAG],
        },
      };

  const collected: MetaMediaItem[] = [];
  let nextUrl: string | null = initialUrl.toString();
  let pageCount = 0;

  while (nextUrl && pageCount < maxPages) {
    const response = await fetch(nextUrl, fetchOptions);
    const payload = (await response.json()) as MetaMediaResponse;

    if (!response.ok || payload.error) {
      const errorMessage =
        payload.error?.message ||
        `Meta API respondió con HTTP ${response.status}`;
      throw new Error(errorMessage);
    }

    if (payload.data?.length) {
      collected.push(...payload.data);
    }

    nextUrl = payload.paging?.next ?? null;
    pageCount += 1;
  }

  return collected
    .map(normalizeMetaItem)
    .filter((post): post is PortfolioPost => post !== null)
    .sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp));
}

/**
 * Renueva el token de larga duración (60 días) antes de que expire.
 */
export async function refreshMetaAccessToken(currentToken: string): Promise<{
  accessToken: string;
  expiresIn: number;
}> {
  const apiMode = getMetaApiMode();
  let url: URL;

  if (apiMode === "facebook_graph") {
    const appId = process.env.META_APP_ID?.trim();
    const appSecret = process.env.META_APP_SECRET?.trim();
    if (!appId || !appSecret) {
      throw new Error(
        "En modo facebook_graph se requieren META_APP_ID y META_APP_SECRET para renovar el token."
      );
    }
    url = new URL(
      `https://graph.facebook.com/${META_GRAPH_VERSION}/oauth/access_token`
    );
    url.searchParams.set("grant_type", "fb_exchange_token");
    url.searchParams.set("client_id", appId);
    url.searchParams.set("client_secret", appSecret);
    url.searchParams.set("fb_exchange_token", currentToken);
  } else {
    url = new URL("https://graph.instagram.com/refresh_access_token");
    url.searchParams.set("grant_type", "ig_refresh_token");
    url.searchParams.set("access_token", currentToken);
  }

  const response = await fetch(url.toString(), {
    method: "GET",
    cache: "no-store",
  });

  const payload = (await response.json()) as MetaRefreshResponse;

  if (!response.ok || payload.error || !payload.access_token) {
    throw new Error(
      payload.error?.message ||
        `No se pudo renovar el token de Meta (HTTP ${response.status}).`
    );
  }

  return {
    accessToken: payload.access_token,
    expiresIn: payload.expires_in ?? 5184000,
  };
}
