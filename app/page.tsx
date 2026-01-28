"use client";
import { useState } from "react";

export default function Home() {
  const [content, setContent] = useState("");
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("/api/pastes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content }),
    });
    
    if (res.ok) {
      const data = await res.json();
      setUrl(data.url);
    } else {
      alert("Error creating paste.");
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-zinc-200 flex flex-col items-center p-8 pt-20">
      <div className="w-full max-w-2xl">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-zinc-500 bg-clip-text text-transparent mb-2">
          PasteBin Light
        </h1>
        <p className="text-zinc-500 mb-8">Secure, temporary text storage.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <textarea 
            className="w-full h-80 p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl focus:ring-2 focus:ring-white/10 focus:border-zinc-700 transition-all font-mono text-sm outline-none"
            placeholder="Paste your code or text here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
          
          <div className="flex gap-4 items-center justify-between p-4 bg-zinc-900/30 border border-zinc-800 rounded-xl text-xs text-zinc-500">
            <span>⏳ Expires in 24h</span>
            <span>👁️ Limit: 100 views</span>
            <button 
              disabled={loading}
              className="bg-white text-black px-6 py-2 rounded-lg font-bold hover:bg-zinc-200 transition-colors disabled:opacity-50"
            >
              {loading ? "Creating..." : "Create Paste"}
            </button>
          </div>
        </form>

        {url && (
          <div className="mt-8 p-6 bg-zinc-900 border border-zinc-700 rounded-xl animate-in fade-in slide-in-from-bottom-4">
            <p className="text-sm font-medium text-zinc-400 mb-2">Your link is ready:</p>
            <div className="flex items-center gap-2">
              <input readOnly value={url} className="bg-black/50 border border-zinc-800 p-2 rounded flex-1 text-sm text-blue-400" />
              <button 
                onClick={() => navigator.clipboard.writeText(url)}
                className="bg-zinc-800 hover:bg-zinc-700 p-2 rounded text-sm"
              >
                Copy
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}