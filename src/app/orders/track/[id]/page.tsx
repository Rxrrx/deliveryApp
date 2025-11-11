"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "next/navigation";
import { RESTAURANTS, kmDistance } from "@/lib/data";
import { getSelectedAddress } from "@/lib/addr";

export default function Track() {
  const { id } = useParams<{ id: string }>();
  const r = RESTAURANTS.find((x) => x.id === id) || RESTAURANTS[0];
  const [pos, setPos] = useState<{ lat: number; lng: number } | null>(null);
  const [t, setT] = useState(0); // 0..1 progreso de repartidor
  const [statusIdx, setStatusIdx] = useState(0);
  const started = useRef(false);

  // destino: dirección seleccionada o fallback cercano al restaurante
  useEffect(() => {
    const addr = getSelectedAddress();
    if (addr?.lat && addr?.lng) {
      setPos({ lat: addr.lat, lng: addr.lng });
      return;
    }
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (g) => setPos({ lat: g.coords.latitude, lng: g.coords.longitude }),
        () => setPos({ lat: r.lat + 0.02, lng: r.lng + 0.02 })
      );
    } else {
      setPos({ lat: r.lat + 0.02, lng: r.lng + 0.02 });
    }
  }, [r.lat, r.lng]);

  // escucha el estado del pedido (confirmado → preparación → recogido → en camino → entregado)
  useEffect(() => {
    const key = `orderStatus:${r.id}`;
    const load = () => {
      try { setStatusIdx(Math.min(Number(localStorage.getItem(key)) || 0, 4)); } catch {}
    };
    load();
    const onStatus = () => load();
    window.addEventListener("order:status", onStatus as EventListener);
    return () => window.removeEventListener("order:status", onStatus as EventListener);
  }, [r.id]);

  // Simulación del avance del repartidor, a partir de "recogido"
  useEffect(() => {
    if (statusIdx < 2) { setT(0); started.current = false; return; }
    if (!started.current) { setT(0.15); started.current = true; }
    const int = setInterval(() => setT((p) => Math.min(1, p + 0.035)), 800);
    return () => clearInterval(int);
  }, [statusIdx]);

  // distancia efectiva; si es muy grande, la limitamos para la demo
  const km = useMemo(() => {
    if (!pos) return undefined;
    const d = kmDistance(r, pos);
    return Math.min(d, 3.5);
  }, [pos, r]);

  // ETA más realista y decreciente con el progreso
  const eta = useMemo(() => {
    const base = r.etaMin || 18;
    const dist = typeof km === "number" ? km : 2.2;
    const minutes = Math.max(5, Math.min(45, base * 0.6 + dist * 3));
    return Math.ceil(minutes * (1 - t));
  }, [km, t, r.etaMin]);

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-lg font-semibold">Tracking del pedido</h1>
      <div className="text-sm text-zinc-600">{r.name}</div>

      <div className="rounded-2xl border h-56 relative overflow-hidden bg-[linear-gradient(45deg,#f5f5f5_25%,transparent_25%),linear-gradient(-45deg,#f5f5f5_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#f5f5f5_75%),linear-gradient(-45deg,transparent_75%,#f5f5f5_75%)] bg-[length:20px_20px] bg-[position:0_0,0_10px,10px_-10px,-10px_0px]">
        {/* puntos */}
        <div className="absolute left-4 top-4 text-xs">🏁 Origen</div>
        <div className="absolute right-4 bottom-4 text-xs">📍 Tú</div>
        {/* repartidor animado */}
        <div className="absolute transition-all duration-700" style={{
          left: `${4 + t * 80}%`,
          top: `${4 + t * 80}%`,
        }}>🚴</div>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-sm">ETA dinámico</div>
        <div className="text-base font-semibold">{eta} min</div>
      </div>
      <div className="w-full h-2 bg-zinc-200 rounded-full overflow-hidden">
        <div className="h-full bg-green-500" style={{ width: `${t * 100}%` }} />
      </div>
      <p className="text-xs text-zinc-500">Geolocalización usada solo para estimar distancia (si autorizas).</p>
    </div>
  );
}

