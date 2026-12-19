import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { PortfolioPost } from "@/types/portfolio";

interface PersistedInstagramState {
  accessToken?: string;
  tokenUpdatedAt?: string;
  tokenExpiresIn?: number;
  backupFeed?: {
    posts: PortfolioPost[];
    savedAt: string;
  };
}

const LOCAL_CACHE_PATH = path.join(
  process.cwd(),
  ".cache",
  "instagram-store.json"
);

const REDIS_TOKEN_KEY = "ig:dannhourglass:token";
const REDIS_BACKUP_FEED_KEY = "ig:dannhourglass:backup_feed";

let memoryState: PersistedInstagramState = {};

function hasUpstashConfig(): boolean {
  return Boolean(
    process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
  );
}

function hasVercelEnvApiConfig(): boolean {
  return Boolean(
    process.env.VERCEL_API_TOKEN && process.env.VERCEL_PROJECT_ID
  );
}

export function getPersistenceMode(): string {
  const modes: string[] = [];
  if (hasUpstashConfig()) modes.push("upstash-redis");
  if (hasVercelEnvApiConfig()) modes.push("vercel-env-api");
  modes.push("local-file+env");
  return modes.join(" + ");
}

async function upstashCommand<T = unknown>(
  args: (string | number)[]
): Promise<T | null> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(args),
      cache: "no-store",
    });

    if (!response.ok) return null;
    const data = (await response.json()) as { result?: T };
    return data.result ?? null;
  } catch {
    return null;
  }
}

async function readLocalState(): Promise<PersistedInstagramState> {
  try {
    const raw = await readFile(LOCAL_CACHE_PATH, "utf8");
    return JSON.parse(raw) as PersistedInstagramState;
  } catch {
    return {};
  }
}

async function writeLocalState(next: PersistedInstagramState): Promise<void> {
  try {
    await mkdir(path.dirname(LOCAL_CACHE_PATH), { recursive: true });
    await writeFile(LOCAL_CACHE_PATH, JSON.stringify(next, null, 2), "utf8");
  } catch {
    // En entornos serverless de solo lectura (ej. Vercel) se ignora de forma segura
  }
}

async function syncTokenToVercelEnv(accessToken: string): Promise<boolean> {
  const apiToken = process.env.VERCEL_API_TOKEN;
  const projectId = process.env.VERCEL_PROJECT_ID;
  if (!apiToken || !projectId) return false;

  const teamQuery = process.env.VERCEL_TEAM_ID
    ? `?teamId=${encodeURIComponent(process.env.VERCEL_TEAM_ID)}&upsert=true`
    : "?upsert=true";

  try {
    const response = await fetch(
      `https://api.vercel.com/v10/projects/${encodeURIComponent(projectId)}/env${teamQuery}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          key: "INSTAGRAM_ACCESS_TOKEN",
          value: accessToken,
          type: "encrypted",
          target: ["production", "preview"],
        }),
        cache: "no-store",
      }
    );

    return response.ok;
  } catch {
    return false;
  }
}

/**
 * Obtiene el token activo de Instagram respetando prioridad:
 * 1. Upstash Redis (persistencia gratuita serverless)
 * 2. Memoria / archivo local (útil en local o VPS)
 * 3. Variable de entorno INSTAGRAM_ACCESS_TOKEN
 */
export async function getActiveAccessToken(): Promise<string | null> {
  if (hasUpstashConfig()) {
    const redisValue = await upstashCommand<string>(["GET", REDIS_TOKEN_KEY]);
    if (redisValue) {
      try {
        const parsed = JSON.parse(redisValue) as { accessToken?: string };
        if (parsed.accessToken) return parsed.accessToken;
      } catch {
        return redisValue;
      }
    }
  }

  if (memoryState.accessToken) {
    return memoryState.accessToken;
  }

  const local = await readLocalState();
  if (local.accessToken) {
    memoryState = { ...memoryState, ...local };
    return local.accessToken;
  }

  const envToken = process.env.INSTAGRAM_ACCESS_TOKEN?.trim();
  return envToken || null;
}

/**
 * Guarda el token renovado en los almacenes configurados para evitar que venza a los 60 días.
 */
export async function saveRefreshedAccessToken(params: {
  accessToken: string;
  expiresIn: number;
}): Promise<{ persistedTo: string[] }> {
  const persistedTo: string[] = [];
  const tokenUpdatedAt = new Date().toISOString();

  memoryState = {
    ...memoryState,
    accessToken: params.accessToken,
    tokenUpdatedAt,
    tokenExpiresIn: params.expiresIn,
  };
  persistedTo.push("memory");

  if (hasUpstashConfig()) {
    const payload = JSON.stringify({
      accessToken: params.accessToken,
      tokenUpdatedAt,
      tokenExpiresIn: params.expiresIn,
    });
    const res = await upstashCommand(["SET", REDIS_TOKEN_KEY, payload]);
    if (res !== null) persistedTo.push("upstash-redis");
  }

  if (hasVercelEnvApiConfig()) {
    const synced = await syncTokenToVercelEnv(params.accessToken);
    if (synced) persistedTo.push("vercel-env");
  }

  const local = await readLocalState();
  await writeLocalState({
    ...local,
    accessToken: params.accessToken,
    tokenUpdatedAt,
    tokenExpiresIn: params.expiresIn,
  });

  return { persistedTo };
}

/**
 * Guarda la última copia válida del feed para respaldo ante fallas temporales de Meta.
 */
export async function saveBackupFeed(posts: PortfolioPost[]): Promise<void> {
  if (posts.length === 0) return;

  const backupFeed = {
    posts,
    savedAt: new Date().toISOString(),
  };

  memoryState.backupFeed = backupFeed;

  if (hasUpstashConfig()) {
    await upstashCommand([
      "SET",
      REDIS_BACKUP_FEED_KEY,
      JSON.stringify(backupFeed),
    ]);
  }

  const local = await readLocalState();
  await writeLocalState({
    ...local,
    backupFeed,
  });
}

/**
 * Recupera la última copia válida del feed si la API de Meta no responde.
 */
export async function getBackupFeed(): Promise<{
  posts: PortfolioPost[];
  savedAt: string;
} | null> {
  if (hasUpstashConfig()) {
    const raw = await upstashCommand<string>(["GET", REDIS_BACKUP_FEED_KEY]);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as {
          posts: PortfolioPost[];
          savedAt: string;
        };
        if (Array.isArray(parsed.posts) && parsed.posts.length > 0) {
          return parsed;
        }
      } catch {
        // continuar con respaldo local
      }
    }
  }

  if (memoryState.backupFeed?.posts.length) {
    return memoryState.backupFeed;
  }

  const local = await readLocalState();
  if (local.backupFeed?.posts.length) {
    memoryState.backupFeed = local.backupFeed;
    return local.backupFeed;
  }

  return null;
}
