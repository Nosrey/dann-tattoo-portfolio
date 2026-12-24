import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { getMetaApiMode } from "@/lib/instagram/meta-client";
import { getInstagramFeed } from "@/lib/instagram/provider";
import {
  getActiveAccessToken,
  getPersistenceMode,
} from "@/lib/instagram/token-store";

export const dynamic = "force-dynamic";

export async function GET() {
  const token = await getActiveAccessToken();
  const feed = await getInstagramFeed();

  return NextResponse.json({
    ok: true,
    configuredProvider: process.env.INSTAGRAM_PROVIDER ?? "mock",
    activeSource: feed.source,
    apiMode: getMetaApiMode(),
    hasAccessToken: Boolean(token),
    hasCronSecret: Boolean(process.env.CRON_SECRET?.trim()),
    persistenceMode: getPersistenceMode(),
    revalidateSeconds: siteConfig.gallery.revalidateSeconds,
    filterHashtag: siteConfig.gallery.filterHashtag,
    postsCount: feed.posts.length,
    lastSyncedAt: feed.lastSyncedAt,
  });
}
