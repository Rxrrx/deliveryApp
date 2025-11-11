"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { RESTAURANTS } from "@/lib/data";

type Status = "confirmado" | "preparacion" | "recogido" | "camino" | "entregado";

const STEPS: { key: Status; label: string }[] = [
  { key: "confirmado", label: "Confirmado" },
  { key: "preparacion", label: "En preparación" },
  { key: "recogido", label: "Recogido" },
  { key: "camino", label: "En camino" },
  { key: "entregado", label: "Entregado" },
];

export default function OrderDetail() {
  const { id } = useParams<{ id: string }>();
  const [idx, setIdx] = useState(0);
  const timerRef = useRef<any>(null);

  const r = RESTAURANTS.find((x) => x.id === id) || RESTAURANTS[0];
  const lastOrder = useMemo(() => {
    try {
      const raw = localStorage.getItem("ordersHistory");
      const list = raw ? JSON.parse(raw) : [];
      return list.find((o: any) => o.rId === r.id) || null;
    } catch { return null; }
  }, [r?.id]);

  useEffect(() => {
    const key = `orderStatus:${r.id}`;
    try {
      const curr = Number(localStorage.getItem(key));
      const recent = lastOrder?.ts && Date.now() - Number(lastOrder.ts) < 60000;
      const initial = recent ? 0 : isNaN(curr) ? 0 : Math.min(curr, STEPS.length - 1);
      setIdx(initial);
      if (recent || isNaN(curr)) localStorage.setItem(key, String(0));
    } catch {}

    const schedule = [3000, 8000, 6000, 10000];
    let step = 0;
    const advance = () => {
      setIdx((prev) => {
        const next = Math.min(prev + 1, STEPS.length - 1);
        try {
          localStorage.setItem(key, String(next));
          window.dispatchEvent(new CustomEvent("order:status", { detail: { id: r.id, idx: next } }));
          const msg =
            next === 0 ? "Pedido confirmado" :
            next === 1 ? "En preparación" :
            next === 2 ? "Pedido listo y recogido" :
            next === 3 ? "Repartidor en camino" :
            "Pedido entregado ✅";
          setTimeout(() => {
            try { window.dispatchEvent(new CustomEvent("toast", { detail: { message: msg } })); } catch {}
            if (next === 3) {
              const chatKey = `chat:${r.id}:repartidor`;
              let thread: any[] = [];
              try { const raw = localStorage.getItem(chatKey); thread = raw ? JSON.parse(raw) : []; } catch {}
              thread = [...thread, { role: "repartidor", text: "¡Voy en camino! Llegaré pronto.", ts: Date.now() }];
              try { localStorage.setItem(chatKey, JSON.stringify(thread)); } catch {}
              try { window.dispatchEvent(new CustomEvent("chat:update", { detail: { id: r.id, tab: "repartidor" } })); } catch {}
            }
          }, 0);
        } catch {}
        return next;
      });
      step++;
      if (step < schedule.length) timerRef.current = setTimeout(advance, schedule[step]);
    };
    timerRef.current = setTimeout(advance, schedule[0]);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [r.id, lastOrder?.ts]);

  const current = STEPS[idx].key as Status;

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-lg font-semibold">Pedido en {r.name}</h1>
      {lastOrder?.addr && (
        <div className="text-xs text-zinc-600">Entrega a: {lastOrder.addr.label} · {lastOrder.addr.address}{lastOrder.addr.extra ? ` · ${lastOrder.addr.extra}` : ''}</div>
      )}
      <div className="space-y-3">
        {STEPS.map((s, i) => (
          <div key={s.key} className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${i <= idx ? "bg-green-500" : "bg-zinc-300"}`} />
            <div className={`text-sm ${i <= idx ? "text-black" : "text-zinc-500"}`}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2 pt-2">
        <Link href={`/orders/track/${r.id}`} className="bg-black text-white rounded-lg py-2 text-center">
          Ver Tracking
        </Link>
        <Link href={`/chat/${r.id}`} className="bg-zinc-100 rounded-lg py-2 text-center">
          Abrir Chat
        </Link>
      </div>

      <p className="text-xs text-zinc-500">Transparencia total: estados visibles en tiempo real.</p>
    </div>
  );
}

