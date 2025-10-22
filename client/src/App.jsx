import { useEffect, useState } from "react";
import FileGrid from "./components/FileGrid";

//  Use .env value or fallback
const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:3010";

export default function App() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  async function load() {
    try {
      setLoading(true);
      setErr("");
      const res = await fetch(`${API_BASE}/api/files`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setFiles(Array.isArray(data) ? data : []);
    } catch (e) {
      setErr(e.message || "Failed to load files.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="sticky top-0 z-10 bg-white/70 backdrop-blur border-b border-gray-200">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <h1 className="text-xl font-semibold">Your File Bot Viewer</h1>
          <button
            onClick={load}
            className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm hover:bg-gray-100 active:scale-[.99] cursor-pointer"
          >
            Refresh
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        {loading && <div className="py-20 text-center text-gray-500">Loading…</div>}
        {!loading && err && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">Error: {err}</div>
        )}
        {!loading && !err && (
          <FileGrid files={files} apiBase={API_BASE} />
        )}
      </main>
    </div>
  );
}
