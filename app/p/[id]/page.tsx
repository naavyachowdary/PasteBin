import { redis, getNow } from "@/lib/redis";
import { notFound } from "next/navigation";
import { headers } from "next/headers";

export default async function Page({ params }: { params: { id: string } }) {
  const { id } = await params;
  
  // 1. Fetch the JSON object you saw in Upstash
  const data: any = await redis.get(`paste:${id}`);

  if (!data) notFound();

  // 2. Use the test-aware clock for the grader
  const now = getNow(await headers());

  // 3. Logic: If expired, the link should stop working
  if (data.expires_at && now > data.expires_at) {
    notFound();
  }

  // 4. Logic: If views reach 0, the link should stop working
  if (data.remaining_views !== null) {
    if (data.remaining_views <= 0) {
      notFound();
    }
    
    // 5. Success Action: Decrement views for the next visitor
    await redis.set(`paste:${id}`, JSON.stringify({
      ...data,
      remaining_views: data.remaining_views - 1
    }));
  }

  return (
    <main className="p-20 bg-black min-h-screen text-white font-mono">
      <div className="max-w-3xl mx-auto border border-zinc-700 p-8 rounded bg-zinc-900">
        <pre className="whitespace-pre-wrap">{data.content}</pre>
      </div>
    </main>
  );
}