"use client";
import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: input }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result || JSON.stringify(data, null, 2));
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-3 text-white">AI Color Palette Generator from Image</h1>
          <p className="text-gray-400 text-lg">Describe what colors, moods, or themes you want in your palette...</p>
        </div>

        <div className="bg-gray-900/60 border border-pink-500/40 rounded-2xl p-8 mb-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2 capitalize">color request</label>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Describe what colors, moods, or themes you want in your palette..."
                rows={5}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500/50 focus:border-pink-500/40 transition-all resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className={"w-full py-3 px-6 rounded-xl font-semibold text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed bg-pink-600 hover:bg-pink-500"}
            >
              {loading ? "Generating..." : "Generate"}
            </button>
          </form>

          {error && (
            <div className="mt-4 p-4 bg-red-500/10 border border-red-500/30 rounded-xl">
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          )}
        </div>

        {result && (
          <div className="bg-gray-900/60 border border-gray-700 rounded-2xl p-8">
            <h3 className="text-lg font-semibold mb-4 text-pink-400">Generated Output</h3>
            <pre className="text-gray-300 whitespace-pre-wrap text-sm font-mono leading-relaxed bg-gray-800/40 rounded-xl p-4 overflow-x-auto">
              {result}
            </pre>
          </div>
        )}

        <div className="mt-8 text-center text-gray-500 text-sm">
          Powered by DeepSeek AI
        </div>
      </div>
    </div>
  );
}
