import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import {
  INSTAGRAM_CACHE_TAG,
  refreshMetaAccessToken,
} from "@/lib/instagram/meta-client";
import {
  getActiveAccessToken,
  saveRefreshedAccessToken,
} from "@/lib/instagram/token-store";

export const dynamic = "force-dynamic";

function isAuthorized(request: Request): boolean {
  const secret = process.env.CRON_SECRET?.trim();
  if (!secret) return false;

  const authHeader = request.headers.get("authorization");
  if (authHeader === `Bearer ${secret}`) return true;

  const url = new URL(request.url);
  return url.searchParams.get("secret") === secret;
}

export async function GET(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json(
      { ok: false, error: "No autorizado" },
      { status: 401 }
    );
  }

  const currentToken = await getActiveAccessToken();
  if (!currentToken) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "No hay INSTAGRAM_ACCESS_TOKEN configurado para renovar.",
      },
      { status: 400 }
    );
  }

  try {
    const refreshed = await refreshMetaAccessToken(currentToken);
    const storage = await saveRefreshedAccessToken({
      accessToken: refreshed.accessToken,
      expiresIn: refreshed.expiresIn,
    });

    revalidateTag(INSTAGRAM_CACHE_TAG, "max");
    revalidatePath("/");

    return NextResponse.json({
      ok: true,
      refreshedAt: new Date().toISOString(),
      expiresInSeconds: refreshed.expiresIn,
      expiresInDays: Math.round(refreshed.expiresIn / 86400),
      persistedTo: storage.persistedTo,
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Error inesperado al renovar token de Instagram.";

    console.error("[Cron Refresh Instagram Token]", message);
    return NextResponse.json(
      { ok: false, error: message },
      { status: 502 }
    );
  }
}
