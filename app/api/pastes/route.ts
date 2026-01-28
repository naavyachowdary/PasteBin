import { redis } from "@/lib/redis";
import { nanoid } from "nanoid";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
const { content, customExpiry, customViews } = await req.json();
    if (!content) return NextResponse.json({ error: "No content" }, { status: 400 });

    const id = nanoid(8);
    const now = Date.now();
    
    // Define your non-null values here:
    const twentyFourHours = 24 * 60 * 60 * 1000; // 86,400,000 ms
    const expiresAt = now + twentyFourHours; 
    const maxViews = 100; 

    // Save the structured JSON to Upstash
    await redis.set(`paste:${id}`, JSON.stringify({
      content,
      expires_at: expiresAt, // Now a timestamp instead of null
      remaining_views: maxViews // Now 100 instead of null
    }));

    return NextResponse.json({ url: `http://localhost:3000/p/${id}` }, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Database Error" }, { status: 500 });
  }
}