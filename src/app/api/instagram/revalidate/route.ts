import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { INSTAGRAM_CACHE_TAG } from "@/lib/instagram/meta-client";
import { getInstagramFeed } from "@/lib/instagram/provider";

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

  revalidateTag(INSTAGRAM_CACHE_TAG, "max");
  revalidatePath("/");

  const feed = await getInstagramFeed({ bypassCache: true });

  return NextResponse.json({
    ok: true,
    source: feed.source,
    postsCount: feed.posts.length,
    lastSyncedAt: feed.lastSyncedAt,
    warning: feed.error ?? null,
  });
}

export async function POST(request: Request) {
  return GET(request);
}
