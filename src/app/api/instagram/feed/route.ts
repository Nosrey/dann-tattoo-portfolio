import { NextResponse } from "next/server";
import { getInstagramFeed } from "@/lib/instagram/provider";

export const dynamic = "force-dynamic";

/**
 * Endpoint público de respaldo usado por el cliente si una pestaña permaneció abierta
 * varias horas y alguna miniatura firmada de Meta expiró (`onError`).
 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const fresh = url.searchParams.get("fresh") === "1";

  const feed = await getInstagramFeed({ bypassCache: fresh });

  return NextResponse.json(
    {
      ok: true,
      posts: feed.posts,
      source: feed.source,
      lastSyncedAt: feed.lastSyncedAt,
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
