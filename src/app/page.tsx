"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { RESTAURANTS, etaText, kmDistance } from "../lib/data";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [favs, setFavs] = useState<string[]>([]);
  const [q, setQ] = useState("");
  const [pos, setPos] = useState<{ lat: number; lng: number } | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem("favs");
    if (raw) setFavs(JSON.parse(raw));
    const u = localStorage.getItem("session");
    if (!u) router.replace("/login");
  }, [router]);

  function toggleFav(id: string) {
    setFavs((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      localStorage.setItem("favs", JSON.stringify(next));
      return next;
    });
  }

  function askGeo() {
    if (!navigator.geolocation) return alert("Geolocalización no disponible");
    navigator.geolocation.getCurrentPosition(
      (g) => setPos({ lat: g.coords.latitude, lng: g.coords.longitude }),
      () => alert("No se pudo obtener tu ubicación")
    );
  }

  const filtered = useMemo(() => {
    const text = q.toLowerCase();
    let list = RESTAURANTS.filter((r) => r.name.toLowerCase().includes(text) || r.category.toLowerCase().includes(text));
    if (pos) list = list.slice().sort((a, b) => kmDistance(pos, a) - kmDistance(pos, b));
    return list;
  }, [q, pos]);

  const recs = useMemo(() => {
    if (!favs.length) return [] as typeof RESTAURANTS;
    const favCats = RESTAURANTS.filter((r) => favs.includes(r.id)).map((r) => r.category);
    const first = RESTAURANTS.filter((r) => favCats.includes(r.category) && !favs.includes(r.id));
    return first;
  }, [favs]);

  return (
    <div className="px-4 py-3 space-y-5 pb-32">
      <div className="flex items-center gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Buscar lugares de comida"
          className="w-full"
        />
        <button onClick={askGeo} className="whitespace-nowrap btn btn-secondary">📍 Cerca</button>
      </div>

      {recs.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-sm font-medium">Recomendado para ti</h2>
          <ul className="flex gap-3 overflow-x-auto pb-1">
            {recs.map((r) => (
              <li key={r.id} className="min-w-[200px] card p-3">
                <Link href={`/r/${r.slug}`} className="font-medium block">{r.name}</Link>
                <div className="text-xs text-zinc-500">{r.category}</div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="space-y-3">
        <h2 className="text-sm font-medium text-zinc-600">Cerca de ti</h2>
        <ul className="grid grid-cols-1 gap-3">
          {filtered.map((r) => {
            const d = pos ? kmDistance(pos, r) : undefined;
            return (
              <li key={r.id} className="card p-3 flex items-center justify-between">
                <div>
                  <Link href={`/r/${r.slug}`} className="font-medium hover:underline">{r.name}</Link>
                  <div className="text-xs text-zinc-500">
                    {r.category} · {etaText(r.etaMin, d)} {d ? `· ${d.toFixed(1)} km` : ""}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => toggleFav(r.id)} className={`px-3 py-1 rounded-full text-xs border ${favs.includes(r.id) ? "bg-yellow-100 border-yellow-300" : "bg-zinc-50 border-zinc-200"}`}>
                    {favs.includes(r.id) ? "★ Favorito" : "☆ Favorito"}
                  </button>
                  <Link href={`/r/${r.slug}`} className="px-3 py-1 rounded-full text-xs btn-primary">Ver menú</Link>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}

