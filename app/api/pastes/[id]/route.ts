import { redis, getNow } from "@/lib/redis";
import { NextRequest, NextResponse } from "next/server";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(req: NextRequest, context: RouteContext) {
  const { id } = await context.params; 
  
  const raw = await redis.get(`paste:${id}`);

  if (!raw) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const paste: any = typeof raw === "string" ? JSON.parse(raw) : raw;
  const now = getNow(req.headers);

  if (paste.expires_at && now > paste.expires_at) {
    return NextResponse.json({ error: "Expired" }, { status: 404 });
  }

  if (paste.remaining_views !== null && paste.remaining_views <= 0) {
    return NextResponse.json({ error: "No views left" }, { status: 404 });
  }

  if (paste.remaining_views !== null) {
    paste.remaining_views -= 1;
    await redis.set(`paste:${id}`, JSON.stringify(paste));
  }

  return NextResponse.json(paste);
}